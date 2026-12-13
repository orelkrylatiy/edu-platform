import { test, expect } from "@playwright/test";

const headers = { "X-Workspace": "1" };
async function register(page, remember = true) {
  const response = await page.request.post("/api/auth/register", {headers,data:{username:"offline_" + Date.now(), password:"offline-test-only-password", invite_code:"e2e-test-invite",remember}});
  expect(response.status()).toBe(201);
  expect((await page.request.post("/api/enrollments/system-analyst",{headers})).ok()).toBe(true);
}
async function shellReady(page) {
  await page.evaluate(async () => { await navigator.serviceWorker.ready; });
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);
}
test("remembered workspace opens offline, saves and revalidates on reconnect", async ({page}) => {
  await register(page);
  await page.goto("/#/system-analyst/lesson/sa-01");
  const note = page.getByRole("textbox",{name:"Мысли, выводы, вопросы"});
  await expect(note).toBeVisible();
  await shellReady(page);
  await page.context().setOffline(true);
  try {
    await page.reload();
    await expect(note).toBeVisible();
    await expect(page.getByTestId("sync-status")).toContainText("Нет связи");
    await note.fill("Offline reload note");
    await expect(page.getByTestId("sync-status")).toContainText("к отправке: 1");
    await expect(page.locator(".note-card").getByText("Сохранено",{exact:true})).toBeVisible();
    await page.reload();
    await expect(note).toHaveValue("Offline reload note");
  } finally { await page.context().setOffline(false); }
  await expect(page.getByTestId("sync-status")).toHaveText("Синхронизировано",{timeout:20000});
  const rows = await (await page.request.get("/api/state")).json();
  expect(rows.find(r => r.kind==="note" && r.id==="sa-01").value).toBe("Offline reload note");
  const cachePaths = await page.evaluate(async () => (await Promise.all((await caches.keys()).map(async key => (await (await caches.open(key)).keys()).map(request=>new URL(request.url).pathname)))).flat());
  expect(cachePaths.every(path => !path.includes("/api/"))).toBe(true);
});
test("offline signout locks cached account and revokes session on reconnect", async ({page}) => {
  await register(page);
  await page.goto("/");
  await expect(page.locator(".hero")).toBeVisible();
  await shellReady(page);
  await page.context().setOffline(true);
  try {
    await page.getByRole("button",{name:"Аккаунт"}).click();
    await page.getByRole("button",{name:"Выйти из аккаунта"}).click();
    await expect(page.locator(".landing-hero")).toBeVisible();
    await page.reload();
    await expect(page.locator(".landing-hero")).toBeVisible();
    await expect(page.locator(".hero")).toHaveCount(0);
  } finally { await page.context().setOffline(false); }
  await expect.poll(async()=> (await (await page.request.get("/api/auth/me")).json()).user).toBe(null);
});
test("nonpersistent session cannot reopen offline", async ({page}) => {
  await register(page,false);
  await page.goto("/");
  await expect(page.locator(".hero")).toBeVisible();
  await shellReady(page);
  await page.context().setOffline(true);
  try {
    await page.reload();
    await expect(page.locator(".landing-hero")).toBeVisible();
    await expect(page.locator(".hero")).toHaveCount(0);
  } finally { await page.context().setOffline(false); }
});
test("server revocation overrides previously cached offline access", async ({page}) => {
  await register(page);
  await page.goto("/");
  await expect(page.locator(".hero")).toBeVisible();
  await shellReady(page);
  await page.context().setOffline(true);
  await page.reload();
  await expect(page.locator(".hero")).toBeVisible();
  await page.context().setOffline(false);
  await expect(page.getByTestId("sync-status")).toHaveText("Синхронизировано",{timeout:20000});
  expect((await page.request.post("/api/auth/logout",{headers})).ok()).toBe(true);
  await page.reload();
  await expect(page.locator(".landing-hero")).toBeVisible();
  await page.context().setOffline(true);
  try {
    await page.reload();
    await expect(page.locator(".landing-hero")).toBeVisible();
  } finally { await page.context().setOffline(false); }
});
