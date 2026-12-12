import { test, expect } from "@playwright/test";

test("study route skips equivalents and persists reversible deferrals", async ({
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
  const endPython = course.lessons.findIndex((l) => l.id === prefix + "py-53");
  expect(endPython).toBeGreaterThan(0);
  const mark = async (task) => {
    const saved = await page.request.put("/api/state/task/" + task.id, {
      headers,
      data: { value: true },
    });
    expect(saved.ok()).toBe(true);
  };
  for (const lesson of course.lessons.slice(0, endPython + 1)) {
    for (const task of lesson.tasks.filter(
      (t) => !t.optional || t.id === prefix + "py-31-v3-exercise-1",
    )) {
      await mark(task);
    }
  }
  await page.goto("/#/" + id + "/home");
  await expect(page.locator(".next-card h2")).toHaveText("Valid Parentheses");
  await expect(page.locator(".lessons")).toContainText("МАРШРУТ");
  await page
    .locator(".lessons .lesson-link")
    .filter({ hasText: "Урок 14." })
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
