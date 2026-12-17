import { test, expect } from "@playwright/test";
import { loginAsOwner } from "./helpers.js";

test.beforeEach(async ({ page }) => {
  await loginAsOwner(page);
});

test("course, notes, timer, theme and mobile navigation", async ({ page }) => {
  await page.goto("/");
  const syncPanel = page.locator(".sync-status");
  await expect(syncPanel).toBeVisible();
  expect(await syncPanel.evaluate((node) => node.getBoundingClientRect().width)).toBeLessThan(1200);
  const topTimer = page.getByTestId("top-timer-toggle");
  await topTimer.click();
  await expect(page.getByRole("dialog", { name: "Управление таймером" })).toBeVisible();
  await page.getByRole("button", { name: "Start timer" }).click();
  await expect(topTimer).toHaveClass(/running/);
  await page.waitForTimeout(100);
  await topTimer.click();
  await page.getByRole("button", { name: "Pause timer" }).click();
  await topTimer.click();
  await page.getByRole("button", { name: "Save and reset timer" }).click();
  await expect(topTimer).toContainText("25:00");
  await expect(
    page.getByRole("heading", { name: /Учёба — это/ }),
  ).toBeVisible();
  await page.screenshot({
    path: "test-results/dashboard-desktop.png",
    fullPage: true,
  });
  await page
    .locator(".hero")
    .getByRole("button", { name: "Продолжить" })
    .click();
  await expect(
    page.getByRole("heading", { name: /диагностика/i }),
  ).toBeVisible();
  const checkbox = page.getByRole("checkbox").first();
  await checkbox.check();
  await expect(checkbox).toBeEnabled();
  await expect(checkbox).toBeChecked();
  const note = page.getByRole("textbox", { name: "Мысли, выводы, вопросы" });
  await note.fill("My persistent note");
  await expect(
    page.locator(".note-card").getByText("Сохранено", { exact: true }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole("heading", { name: /диагностика/i }),
  ).toBeVisible();
  await expect(page.getByRole("checkbox").first()).toBeChecked();
  await expect(
    page.getByRole("textbox", { name: "Мысли, выводы, вопросы" }),
  ).toHaveValue("My persistent note");
  await page.getByRole("button", { name: "Сменить тему" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Сменить тему" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page
    .locator(".lesson-top")
    .getByRole("button", { name: "AI mentor" })
    .click();
  await expect(page.locator(".chat")).toBeVisible();
  await expect(page.locator(".context")).toContainText(/диагностика/i);
  await page.screenshot({
    path: "test-results/lesson-dark.png",
    fullPage: true,
  });
  await page.getByRole("button", { name: "Close chat" }).click();
  // Opening the focus timer from within a lesson must show the anchored
  // popover without navigating away from the current lesson.
  await page.evaluate(() =>
    window.dispatchEvent(new CustomEvent("workspace:open-timer")),
  );
  await expect(
    page.getByRole("dialog", { name: "Управление таймером" }),
  ).toBeVisible();
  await expect(page).toHaveURL(/#\/system-analyst\/lesson\//);
  await expect(
    page.getByRole("heading", { name: /диагностика/i }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("dialog", { name: "Управление таймером" }),
  ).toHaveCount(0);
  await page.getByRole("button", { name: "Фокус", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: /Меньше шума/ }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Start", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Pause", exact: true }),
  ).toBeVisible();
  await page.waitForTimeout(1500);
  await page.getByRole("button", { name: "Pause", exact: true }).click();
  await page.getByRole("button", { name: "Save session and reset" }).click();
  await expect(page.locator(".focus-time")).toHaveText("25:00");
  await page.getByRole("button", { name: "Активность" }).click();
  await expect(page.getByRole("heading", { name: "Активность" })).toBeVisible();
  await expect(page.locator(".active-day")).toHaveCount(1);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  await expect(page.getByRole("heading", { name: "Активность" })).toBeVisible();
  await expect(page.locator(".sidebar")).toHaveCount(0);
  await page.getByRole("button", { name: "Навигация" }).click();
  await expect(page.locator(".sidebar")).toBeVisible();
  await page.getByRole("button", { name: "Collapse navigation" }).click();
  await expect(page.locator(".sidebar")).toHaveCount(0);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({
    path: "test-results/dashboard-mobile.png",
    fullPage: true,
  });
});

test("mentor panels resize, collapse and start isolated chat sessions", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page
    .locator(".hero")
    .getByRole("button", { name: "Продолжить" })
    .click();
  await page.getByRole("button", { name: "Открыть AI-чат" }).click();
  const chat = page.locator(".chat");
  await expect(chat).toBeVisible();
  const chatHandle = page.getByRole("separator", { name: "Ширина чата" });
  const navHandle = page.getByRole("separator", { name: "Ширина навигации" });
  const before = (await chat.boundingBox()).width;
  await chatHandle.focus();
  await chatHandle.press("ArrowLeft");
  expect((await chat.boundingBox()).width).toBeGreaterThan(before);
  const dragStart = await chatHandle.boundingBox();
  const widthBeforeDrag = (await chat.boundingBox()).width;
  await page.mouse.move(dragStart.x + dragStart.width / 2, dragStart.y + 100);
  await page.mouse.down();
  await page.mouse.move(dragStart.x - 40, dragStart.y + 100, { steps: 5 });
  await page.mouse.up();
  expect((await chat.boundingBox()).width).toBeGreaterThan(widthBeforeDrag);
  const navBefore = (await page.locator(".sidebar").boundingBox()).width;
  await navHandle.focus();
  await navHandle.press("ArrowRight");
  expect((await page.locator(".sidebar").boundingBox()).width).toBeGreaterThan(
    navBefore,
  );
  await expect(chat.locator(".chat-modes")).toHaveCount(0);
  const requests = [];
  await page.route("**/api/chat", async (route) => {
    const body = route.request().postDataJSON();
    requests.push(body);
    await route.fulfill({
      json: {
        messages: [
          { role: "user", content: body.text },
          { role: "assistant", content: "Ответ" },
        ],
      },
    });
  });
  const input = chat.getByRole("textbox", { name: "Message" });
  await input.fill("Первый вопрос");
  await chat.getByRole("button", { name: "Отправить" }).click();
  await expect(chat.getByText("Первый вопрос", { exact: true })).toBeVisible();
  await chat.getByRole("button", { name: "+ Новый чат", exact: true }).click();
  await expect(chat.getByText("Первый вопрос", { exact: true })).toHaveCount(0);
  await input.fill("Второй вопрос");
  const sessions = chat.getByRole("combobox", { name: "Сессия чата" });
  const draftSession = await sessions.inputValue();
  await chat.getByRole("button", { name: "+ Новый чат", exact: true }).click();
  await expect(input).toHaveValue("");
  await sessions.selectOption(draftSession);
  await expect(input).toHaveValue("Второй вопрос");
  await chat.getByRole("button", { name: "Отправить" }).click();
  await expect(chat.getByText("Второй вопрос", { exact: true })).toBeVisible();
  expect(requests[0].mode).toBe("tutor");
  expect(requests[0].session_id).toBeNull();
  expect(requests[1].session_id).toMatch(/^[a-f0-9-]{36}$/);
  await chat.getByRole("combobox", { name: "Сессия чата" }).selectOption("");
  await expect(chat.getByText("Первый вопрос", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Свернуть AI-чат" }).click();
  await expect(chat).toHaveCount(0);
  await page.getByRole("button", { name: "Открыть AI-чат" }).click();
  await expect(chat.getByText("Первый вопрос", { exact: true })).toBeVisible();
  await chat.getByRole("button", { name: "История", exact: true }).click();
  await expect(
    chat.locator(".history-item").filter({ hasText: "Первый вопрос" }),
  ).toBeVisible();
  await chat.getByRole("button", { name: "Чат", exact: true }).click();
  const savedChatWidth = (await chat.boundingBox()).width;
  const savedNavWidth = (await page.locator(".sidebar").boundingBox()).width;
  await page.reload();
  await page.getByRole("button", { name: "Открыть AI-чат" }).click();
  expect((await chat.boundingBox()).width).toBe(savedChatWidth);
  expect((await page.locator(".sidebar").boundingBox()).width).toBe(
    savedNavWidth,
  );
});

test("course selection, notes, deep links, and 90-minute timer", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Аккаунт" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByRole("button", { name: "Все курсы", exact: true }).click();
  const card = page
    .locator(".catalog-card")
    .filter({ hasText: "Frontend Engineering" });
  await card.getByRole("button").click();
  await expect(page.locator(".sidebar .workspace-course-switch")).toHaveValue(
    "frontend",
  );
  await expect(
    page.locator(".nav-item").filter({ hasText: "Практикум" }),
  ).toHaveCount(0);
  await expect(page.locator(".sidebar")).not.toContainText("SA Practice Lab");
  await page.locator(".lessons .lesson-link").first().click();
  await expect(page).toHaveURL(/#\/frontend\/lesson\//);
  const note = page.getByRole("textbox", { name: "Мысли, выводы, вопросы" });
  await note.fill("A course-specific note");
  await expect(
    page.locator(".note-card").getByText("Сохранено", { exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Материалы", exact: true }).click();
  await expect(page.locator(".compact-note")).toContainText(
    "A course-specific note",
  );
  await page.getByRole("button", { name: "Добавить заметку" }).click();
  const customNote = page.locator(".custom-note-card").first();
  const customEditor = customNote.getByRole("textbox", { name: "Содержание заметки" });
  await customEditor.fill("# Pandas joins\n\nLEFT JOIN сохраняет строки левой таблицы.");
  await expect(customNote.getByText("Сохранено", { exact: true })).toBeVisible();
  await page.reload();
  await page.getByRole("button", { name: "Материалы", exact: true }).click();
  const savedCustomNote = page.locator(".custom-note-card").first();
  await expect(savedCustomNote).toContainText("Pandas joins");
  await expect(savedCustomNote.getByRole("textbox", { name: "Содержание заметки" })).toHaveValue(/LEFT JOIN/);
  page.once("dialog", (dialog) => dialog.accept());
  await savedCustomNote.getByRole("button", { name: "Удалить заметку" }).click();
  await expect(page.locator(".custom-note-card")).toHaveCount(0);
  await page.goBack();
  await expect(note).toHaveValue("A course-specific note");
  await page.getByRole("button", { name: "Фокус", exact: true }).click();
  await page.getByLabel("Focus or break duration").selectOption("5400");
  await page.getByRole("button", { name: "Start", exact: true }).click();
  await expect(page.locator(".focus-time")).not.toHaveText("90:01");
  await page.getByRole("button", { name: "Отменить сессию" }).click();
  await page.getByRole("button", { name: "Отменить без сохранения" }).click();
  await expect(page.locator(".focus-time")).toHaveText("90:00");
  await page
    .getByRole("combobox", { name: "Активный курс" })
    .selectOption("system-analyst");
});

test("focus noise controls persist independently of timer alerts", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute(
    "href",
    "/favicon.svg",
  );
  expect((await page.request.get("/favicon.svg")).ok()).toBe(true);
  await page.getByRole("button", { name: "Фокус", exact: true }).click();
  const noise = page.getByLabel("Фоновые звуки");
  const volume = page.getByLabel("Громкость фона");
  await expect(noise).toHaveValue("off");
  await expect(volume).toBeDisabled();
  await noise.selectOption("grey");
  await expect(volume).toBeEnabled();
  await volume.fill("0.5");
  await page.getByLabel("Звуки таймера").uncheck();
  await page.getByRole("button", { name: "Start", exact: true }).click();
  await page.getByRole("button", { name: "Pause", exact: true }).click();
  await page.reload();
  await expect(noise).toHaveValue("grey");
  await expect(volume).toHaveValue("0.5");
  await expect(page.getByLabel("Звуки таймера")).not.toBeChecked();
  await noise.selectOption("off");
  await expect(volume).toBeDisabled();
});
