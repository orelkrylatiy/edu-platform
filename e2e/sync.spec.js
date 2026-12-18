import { test, expect } from "@playwright/test";

test.describe("Mocked network failures", () => {
  test.use({ serviceWorkers: "block" });

  test("IndexedDB outbox survives reload, syncs and resolves device conflicts", async ({ page }) => {
    const headers = { "X-Workspace": "1" };
    const username = "sync_" + Date.now();
    const registered = await page.request.post("/api/auth/register", { headers, data: { username, password: "sync-test-only-password", invite_code: "e2e-test-invite" } });
    expect(registered.status()).toBe(201);
    expect((await page.request.post("/api/enrollments/system-analyst", {headers})).ok()).toBe(true);
    await page.goto("/#/system-analyst/lesson/sa-01");
    const note = page.getByRole("textbox", { name: "Мысли, выводы, вопросы" });
    await expect(note).toBeVisible();
    let blockedWrites = 0;
    const blockWrites = async route => {
      blockedWrites += 1;
      await route.abort("internetdisconnected");
    };
    await page.route("**/api/state/note/*", blockWrites);
    await note.fill("Offline draft");
    await page.locator(".note-card").getByRole("button", { name: "Сохранить", exact: true }).click();
    await expect.poll(() => blockedWrites).toBeGreaterThanOrEqual(1);
    await expect(page.getByTestId("sync-status")).toContainText("к отправке: 1");
    await expect(page.locator(".note-card").getByText("Сохранено", {exact:true})).toBeVisible();
    await page.reload();
    await expect(note).toHaveValue("Offline draft");
    await page.unroute("**/api/state/note/*", blockWrites);
    await page.getByRole("button", {name:"Синхронизировать",exact:true}).click();
    await expect(page.getByTestId("sync-status")).toHaveText("Синхронизировано");
    const data = await page.request.get("/api/state");
    expect((await data.json()).find(r => r.kind === "note" && r.id === "sa-01").value).toBe("Offline draft");
    const previousBlockedWrites = blockedWrites;
    await page.route("**/api/state/note/*", blockWrites);
    await note.fill("Local edit");
    await page.locator(".note-card").getByRole("button", { name: "Сохранить", exact: true }).click();
    await expect.poll(() => blockedWrites).toBeGreaterThan(previousBlockedWrites);
    await expect(page.getByTestId("sync-status")).toContainText("к отправке: 1");
    await expect(page.locator(".note-card").getByText("Сохранено", {exact:true})).toBeVisible();
    expect((await page.request.put("/api/state/note/sa-01", {headers,data:{value:"Other device"}})).ok()).toBe(true);
    await page.unroute("**/api/state/note/*", blockWrites);
    await page.getByRole("button", {name:"Синхронизировать",exact:true}).click();
    await expect(page.locator(".sync-conflict")).toContainText("Other device");
    await expect(page.locator(".sync-conflict")).toContainText("Local edit");
    await page.getByRole("button", {name:"Оставить мою версию"}).click();
    await expect(page.getByTestId("sync-status")).toHaveText("Синхронизировано");
    const final = await page.request.get("/api/state");
    expect((await final.json()).find(r => r.kind === "note" && r.id === "sa-01").value).toBe("Local edit");
  });
});


test("real offline edits reach the server and another open device", async ({ page, browser }) => {
  const headers = { "X-Workspace": "1" };
  const username = "sync_live_" + Date.now();
  const password = "sync-test-only-password";
  const registered = await page.request.post("/api/auth/register", { headers, data: { username, password, invite_code: "e2e-test-invite" } });
  expect(registered.status()).toBe(201);
  expect((await page.request.post("/api/enrollments/system-analyst", {headers})).ok()).toBe(true);
  const other = await browser.newContext();
  try {
    expect((await other.request.post("/api/auth/login", { headers, data:{ username,password } })).ok()).toBe(true);
    const second = await other.newPage();
    await page.goto("/#/system-analyst/lesson/sa-01");
    await second.goto("/#/system-analyst/lesson/sa-01");
    const note = page.getByRole("textbox", { name: "Мысли, выводы, вопросы" });
    const remoteNote = second.getByRole("textbox", { name: "Мысли, выводы, вопросы" });
    await expect(note).toBeVisible();
    await expect(remoteNote).toBeVisible();
    await page.context().setOffline(true);
    await note.fill("Saved while completely offline");
    await expect(page.getByTestId("sync-status")).toContainText("к отправке: 1");
    await expect(page.locator(".note-card").getByText("Сохранено", {exact:true})).toBeVisible();
    await expect(remoteNote).toHaveValue("");
    await page.context().setOffline(false);
    await expect(page.getByTestId("sync-status")).toHaveText("Синхронизировано", {timeout:15000});
    await second.getByRole("button", {name:"Синхронизировать",exact:true}).click();
    await expect(remoteNote).toHaveValue("Saved while completely offline");
    // Make a conflicting edit and verify choosing the server updates the open editor.
    await page.context().setOffline(true);
    await note.fill("Local version to discard");
    await expect(page.locator(".note-card").getByText("Сохранено", {exact:true})).toBeVisible();
    await remoteNote.fill("Newer server version");
    await expect(second.getByTestId("sync-status")).toHaveText("Синхронизировано");
    await expect(second.locator(".note-card").getByText("Сохранено", {exact:true})).toBeVisible();
    await page.context().setOffline(false);
    await expect(page.locator(".sync-conflict")).toContainText("Newer server version", {timeout:15000});
    await page.getByRole("button", {name:"Принять серверную версию"}).click();
    await expect(note).toHaveValue("Newer server version");
    await expect(page.getByTestId("sync-status")).toHaveText("Синхронизировано");
  } finally {
    await page.context().setOffline(false);
    await other.close();
  }
});
