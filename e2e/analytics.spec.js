import { test, expect } from "@playwright/test";
import { loginAsOwner } from "./helpers.js";

test("statistics periods, ambient sounds and AI analysis", async ({ page }) => {
  await loginAsOwner(page);
  await page.route("**/api/insights", async (route) => {
    expect(route.request().postDataJSON().course_id).toBe("system-analyst");
    await route.fulfill({ json: { analysis: "План: закрепить навыки.", provider: "mock" } });
  });
  await page.goto("/#/system-analyst/home");
  await expect(page.getByText("ЗАВЕРШЁННОСТЬ КУРСА")).toBeVisible();
  await expect(page.getByText("ПРОГНОЗ ОБУЧЕНИЯ")).toHaveCount(0);
  await expect(page.getByText("СЦЕНАРИЙ ПОДГОТОВКИ К РАБОТЕ")).toHaveCount(0);
  await expect(page.getByText("План: закрепить навыки.")).toBeVisible();
  await page.getByRole("button", { name: "Обновить анализ" }).click();
  await expect(page.getByText("План: закрепить навыки.")).toBeVisible();
  await page.getByRole("button", { name: "Вся статистика" }).click();
  await expect(page.getByRole("heading", { name: "Статистика обучения" })).toBeVisible();
  for (const [label, count] of [["Сегодня", 1], ["7 дней", 7], ["30 дней", 30]]) {
    await page.getByRole("button", { name: label, exact: true }).click();
    await expect(page.locator(".analytics-day")).toHaveCount(count);
  }
  await page.reload();
  await expect(page.getByRole("heading", { name: "Статистика обучения" })).toBeVisible();
  await page.locator(".nav-item").filter({ hasText: "Фокус" }).click();
  await expect(page.getByRole("button", { name: "Проверить звук" })).toHaveCount(0);
  const sounds = page.getByLabel("Фоновые звуки");
  await expect(sounds.locator("option")).toHaveCount(6);
  await sounds.selectOption("rain");
  await page.reload();
  await expect(page.getByLabel("Фоновые звуки")).toHaveValue("rain");
  await sounds.selectOption("off");
});
