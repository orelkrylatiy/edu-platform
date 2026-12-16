import { test, expect } from "@playwright/test";
import { loginAsOwner } from "./helpers.js";

test("weekly evidence analysis is automatic, factual, and charts expose hover details", async ({ page }) => {
  let insightCalls = 0;
  let persistedInsight = null;
  await page.route("**/api/state", async (route) => {
    const response = await route.fetch();
    const rows = (await response.json()).filter((row) => !(row.kind === "insight" && row.id === "system-analyst"));
    if (persistedInsight) rows.push({ kind: "insight", id: "system-analyst", value: persistedInsight, revision: 1 });
    await route.fulfill({ response, json: rows });
  });
  await page.route("**/api/providers", (route) => route.fulfill({
    json: { auto: true, openai: true, glm: false, humanizer: false, opencode: false },
  }));
  await page.route("**/api/insights", async (route) => {
    insightCalls++;
    const body = route.request().postDataJSON();
    expect(body.course_id).toBe("system-analyst");
    expect(body.provider).toBe("auto");
    persistedInsight = {
      analysis: "В заметках есть объяснение JOIN и примеры проверки результата.",
      provider: "mock",
      generated_at: new Date().toISOString(),
      analysis_version: 2,
    };
    await route.fulfill({ json: persistedInsight });
  });
  await loginAsOwner(page);
  await page.goto("/#/system-analyst/home");
  await expect(page.getByText("ФАКТЫ ОБ ОБУЧЕНИИ")).toBeVisible();
  await expect(page.getByText("В заметках есть объяснение JOIN и примеры проверки результата.")).toBeVisible();
  await expect(page.getByText("Ориентир завершения курса")).toHaveCount(0);
  await expect(page.getByText("СЦЕНАРИЙ ПОДГОТОВКИ К РАБОТЕ")).toHaveCount(0);
  expect(insightCalls).toBe(1);
  await page.reload();
  await expect(page.getByText("В заметках есть объяснение JOIN и примеры проверки результата.")).toBeVisible();
  expect(insightCalls).toBe(1);

  await page.getByRole("button", { name: "Вся статистика" }).click();
  await expect(page.getByRole("heading", { name: "Статистика обучения" })).toBeVisible();
  for (const [label, count] of [["Сегодня", 1], ["7 дней", 7], ["30 дней", 30]]) {
    await page.getByRole("button", { name: label, exact: true }).click();
    await expect(page.locator(".analytics-day")).toHaveCount(count);
  }
  const bar = page.locator(".analytics-day").first();
  await expect(bar).toHaveAttribute("data-tooltip", /сессий/);
  await bar.hover();
  await expect.poll(() => bar.evaluate((node) => getComputedStyle(node, "::after").opacity)).toBe("1");
  const courseRows = await page.locator(".course-progress-row").allTextContents();
  expect(courseRows.every((text) => {
    const ratio = text.split(" ").find((part) => part.includes("/") && Number.isFinite(Number(part.split("/")[0])));
    return !ratio || Number(ratio.split("/")[0]) > 0;
  })).toBe(true);

  await page.locator(".nav-item").filter({ hasText: "Фокус" }).click();
  await expect(page.getByRole("button", { name: "Проверить звук" })).toHaveCount(0);
  const sounds = page.getByLabel("Фоновые звуки");
  await expect(sounds.locator("option")).toHaveCount(6);
  await sounds.selectOption("rain");
  await page.reload();
  await expect(page.getByLabel("Фоновые звуки")).toHaveValue("rain");
  await sounds.selectOption("off");
});
