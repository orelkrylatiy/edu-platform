import { test, expect } from "@playwright/test";
import { loginAsOwner } from "./helpers.js";

test.beforeEach(async ({ page }) => {
  await loginAsOwner(page);
});

test("every view renders on desktop and mobile without overflow", async ({
  page,
}) => {
  test.setTimeout(90000);
  for (const view of [
    { name: "desktop", width: 1440, height: 900 },
    { name: "mobile", width: 390, height: 844 },
  ]) {
    await page.setViewportSize({ width: view.width, height: view.height });
    if (view.name === "mobile") {
      await page.evaluate(() => {
        localStorage.setItem("course", JSON.stringify("system-analyst"));
        localStorage.setItem("lesson", JSON.stringify("sa-01"));
      });
    }
    await page.goto("/#/system-analyst/home");
    await expect(page.locator(".hero h1")).toBeVisible();
    async function visit(id, label) {
      if (id === "knowledge")
        await page.goto("/#/system-analyst/knowledge/sa-roadmap");
      else if (["courses", "skills", "settings"].includes(id)) {
        await page.getByRole("button", { name: "Аккаунт" }).click();
        if (id !== "settings")
          await page.getByRole("button", { name: label, exact: true }).click();
        await expect(page.getByRole("dialog")).toBeVisible();
      } else if (id !== "home") {
        if (!(await page.locator(".sidebar").isVisible()))
          await page.getByRole("button", { name: "Навигация" }).click();
        await page.locator(".nav-item").filter({ hasText: label }).click();
      }
      await expect(page.locator(".main")).toBeVisible();
      await page.waitForTimeout(250);
      await expect
        .poll(() =>
          page.evaluate(
            () => document.documentElement.scrollWidth <= window.innerWidth,
          ),
        )
        .toBe(true);
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({
        path: "test-results/" + view.name + "-" + id + ".png",
        fullPage: id !== "knowledge",
      });
      if (["courses", "skills", "settings"].includes(id))
        await page.getByRole("button", { name: "Close dialog" }).click();
    }
    await visit("home", "Обзор");
    await visit("courses", "Все курсы");
    await visit("practice", "Практикум");
    await expect(page.locator(".practice-card")).toHaveCount(14);
    await visit("knowledge", "Библиотека");
    await expect(page.locator(".document-tabs button")).toHaveCount(0);
    await expect(page.locator(".document-reader")).toContainText(
      "Middle System Analyst",
    );
    await visit("calendar", "Активность");
    await expect(page.locator(".calendar-grid.weekly .day")).toHaveCount(7);
    const firstPeriod = await page
      .locator(".calendar-toolbar h2")
      .textContent();
    await page
      .getByRole("button", { name: "Следующая неделя или месяц" })
      .click();
    await expect(page.locator(".calendar-toolbar h2")).not.toHaveText(
      firstPeriod,
    );
    await page
      .getByRole("button", { name: "Предыдущая неделя или месяц" })
      .click();
    await expect(page.locator(".calendar-toolbar h2")).toHaveText(firstPeriod);
    await page.getByRole("button", { name: "Месяц", exact: true }).click();
    expect(
      await page.locator(".calendar-grid.monthly .day").count(),
    ).toBeGreaterThanOrEqual(28);
    await visit("focus", "Фокус");
    await visit("artifacts", "Материалы");
    await visit("skills", "Навыки");
    await visit("settings", "Настройки");
    if (!(await page.locator(".sidebar").isVisible()))
      await page.getByRole("button", { name: "Навигация" }).click();
    await page.locator(".lessons .lesson-link").first().click();
    await expect(page.locator(".task").first()).toBeVisible();
    await expect
      .poll(() =>
        page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      )
      .toBe(true);
    await page.waitForTimeout(250);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({
      path: "test-results/" + view.name + "-lesson.png",
      fullPage: true,
    });
    await page
      .locator(".lesson-top")
      .getByRole("button", { name: "AI mentor" })
      .click();
    await expect(page.locator(".chat")).toBeVisible();
    await page.waitForTimeout(250);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({
      path: "test-results/" + view.name + "-mentor.png",
      fullPage: true,
    });
  }
});

test("light mode remains legible and calendar expands", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Сменить тему" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.waitForTimeout(250);
  await page.screenshot({
    path: "test-results/light-overview.png",
    fullPage: true,
  });
  await page.locator(".nav-item").filter({ hasText: "Активность" }).click();
  await page.getByRole("button", { name: "Месяц", exact: true }).click();
  await expect(page.locator(".calendar-grid.monthly")).toBeVisible();
  await page.screenshot({
    path: "test-results/light-calendar-month.png",
    fullPage: true,
  });
});
