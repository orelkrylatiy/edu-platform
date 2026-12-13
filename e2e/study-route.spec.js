import { test, expect } from "@playwright/test";

test("streamlined route has unique practice and persists reversible deferrals", async ({
  page,
}) => {
  test.setTimeout(60000);
  const headers = { "X-Workspace": "1" };
  const id = "ml-foundations";
  const prefix = id + "-";
  const registration = await page.request.post("/api/auth/register", {
    headers,
    data: {
      username: "route_" + Date.now(),
      password: "e2e-route-test-only-123!",
      invite_code: "e2e-test-invite",
      remember: true,
    },
  });
  expect(registration.status()).toBe(201);
  expect(
    (await page.request.post("/api/enrollments/" + id, { headers })).ok(),
  ).toBe(true);
  const response = await page.request.get("/api/content");
  expect(response.ok()).toBe(true);
  const course = (await response.json()).find((c) => c.id === id);
  const endPython = course.lessons.findIndex((l) => l.id === prefix + "py-34");
  expect(endPython).toBeGreaterThan(0);
  const mark = async (task) => {
    const saved = await page.request.put("/api/state/task/" + task.id, {
      headers,
      data: { value: true },
    });
    expect(saved.ok()).toBe(true);
  };
  await page.goto("/#/" + id + "/home");
  await expect(page.locator(".next-card h2")).toContainText("Урок 6.");
  const sidebar = page.locator(".sidebar");
  const route = sidebar.locator(".lessons .lesson-link");
  await expect(route).toHaveCount(course.lessons.length + 8);
  for (const title of ["Valid Palindrome", "Contains Duplicate", "Valid Anagram", "Two Sum", "Mock №", "Резерв: повторная проверка"]) {
    await expect(sidebar.locator(".lesson-link").filter({hasText:title})).toHaveCount(0);
  }
  for (const title of ["Valid Parentheses","Binary Search"]) {
    await expect(sidebar.locator(".lesson-link").filter({hasText:title})).toHaveCount(1);
  }
  const routeTitles = await route.allTextContents();
  expect(routeTitles[7]).toContain("Урок 8.");
  expect(routeTitles[8]).toContain("Valid Parentheses");
  expect(routeTitles[9]).toContain("Binary Search");
  expect(routeTitles[10]).toContain("Урок 9.");
  for (const lesson of course.lessons.slice(0, endPython + 1)) {
    for (const task of lesson.tasks.filter(t => !t.optional)) await mark(task);
  }
  // API writes do not automatically refresh the mounted SPA at the same hash.
  await page.reload();
  await expect(page.locator(".next-card h2")).toHaveText("Valid Parentheses");
  await expect(page.locator(".lessons")).toContainText("МАРШРУТ");
  await page
    .locator(".lessons .lesson-link")
    .filter({ hasText: "Урок 8." })
    .click();
  await page
    .getByRole("button", { name: "Следующая практика", exact: true })
    .click();
  await expect(page.locator(".page-title")).toContainText("Valid Parentheses");
  await page.getByRole("button", { name: "Пропустить факультатив" }).click();
  await expect(page.locator(".page-title")).toContainText("Binary Search");
  await page.reload();
  await page.locator(".nav-item").filter({ hasText: "Обзор" }).click();
  await expect(page.locator(".next-card h2")).toHaveText("Binary Search");
  await page.locator(".nav-item").filter({ hasText: "Практикум" }).click();
  await expect(page.locator(".practice-card")).toHaveCount(8);
  await expect(
    page.locator(".practice-card").filter({ hasText: "Резерв: повторная проверка" }),
  ).toHaveCount(0);
  const card = page.locator(".practice-card").filter({
    has: page.getByRole("heading", { name: "Valid Parentheses", exact: true }),
  });
  await expect(card).toContainText("Пропущено");
  await card.getByRole("button", { name: "Открыть практику" }).click();
  await expect(page.getByRole("checkbox").first()).not.toBeChecked();
  await page.getByRole("button", { name: "Вернуть в маршрут" }).click();
  await expect(
    page.getByRole("button", { name: "Пропустить факультатив" }),
  ).toBeVisible();
  await page.locator(".nav-item").filter({ hasText: "Обзор" }).click();
  await expect(page.locator(".next-card h2")).toHaveText("Valid Parentheses");
});


test("ML evidence rubric shows concrete criteria and saved ratings in statistics", async ({page}) => {
  const headers = {"X-Workspace":"1"};
  const id = "ml-foundations";
  const registration = await page.request.post("/api/auth/register",{headers,data:{username:"rubric_"+Date.now(),password:"e2e-rubric-test-only-123!",invite_code:"e2e-test-invite"}});
  expect(registration.status()).toBe(201);
  expect((await page.request.post("/api/enrollments/"+id,{headers})).ok()).toBe(true);
  await page.goto("/#/"+id+"/home");
  await expect(page.locator(".hero")).toBeVisible();
  await page.getByRole("button",{name:"Аккаунт"}).click();
  await page.getByRole("button",{name:"Навыки",exact:true}).click();
  await expect(page.getByRole("heading",{name:"Результаты этапа 1"})).toBeVisible();
  const entry=page.locator(".rubric-entry").filter({hasText:"Python: решения с автопроверкой"});
  await entry.getByText("Критерии 0–2",{exact:true}).click();
  await expect(entry).toContainText("Все обязательные упражнения Python приняты");
  await entry.getByRole("button",{name:"Python: решения с автопроверкой 2",exact:true}).click();
  await expect(entry.getByRole("button",{name:"Python: решения с автопроверкой 2",exact:true})).toHaveAttribute("aria-pressed","true");
  await expect(page.getByTestId("sync-status")).toHaveText("Синхронизировано");
  await page.getByRole("button",{name:"Close dialog"}).click();
  await page.locator(".nav-item").filter({hasText:"Статистика"}).click();
  await expect(page.getByText("Python: решения с автопроверкой",{exact:true})).toBeVisible();
  const rows=await (await page.request.get("/api/state")).json();
  expect(rows.find(r=>r.kind==="rubric"&&r.id===id+":"+id+"-rubric-v8-python").value).toBe(2);
});
