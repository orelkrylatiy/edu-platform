import { test, expect } from "@playwright/test";
import { loginAsOwner } from "./helpers.js";
import { dateKey } from "../src/learning.js";

test("daily streak, completed Pomodoro and timer audio", async ({ page }) => {
  await loginAsOwner(page);
  const noon = new Date();
  noon.setHours(12, 0, 0, 0);
  const yesterday = new Date(noon);
  yesterday.setDate(yesterday.getDate() - 1);
  const history = [
    {
      kind: "session",
      id: "previous",
      value: { date: dateKey(yesterday), seconds: 1500 },
    },
  ];
  await page.route("**/api/state", (route) => route.fulfill({ json: history }));
  let saved;
  await page.route("**/api/state/settings/*", async (route) => {
    const id = decodeURIComponent(new URL(route.request().url()).pathname.split("/").at(-1));
    const value = route.request().postDataJSON().value;
    history.push({ kind: "settings", id, value, revision: 1 });
    await route.fulfill({ json: { saved: true, revision: 1 } });
  });
  await page.route("**/api/state/session/*", async (route) => {
    saved = route.request().postDataJSON().value;
    const id = decodeURIComponent(new URL(route.request().url()).pathname.split("/").at(-1));
    history.push({ kind: "session", id, value: saved, revision: 1 });
    await route.fulfill({ json: { saved: true, revision: 1 } });
  });
  await page.addInitScript(() => {
    window.testTones = [];
    window.AudioContext = class {
      state = "running";
      currentTime = 0;
      destination = {};
      resume() {
        return Promise.resolve();
      }
      close() {
        return Promise.resolve();
      }
      createOscillator() {
        return {
          frequency: { value: 0 },
          connect() {},
          disconnect() {},
          start() {
            window.testTones.push(this.frequency.value);
          },
          stop() {},
        };
      }
      createGain() {
        return {
          gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {} },
          connect() {},
          disconnect() {},
        };
      }
    };
  });
  await page.clock.install({ time: noon });
  await page.goto("/");
  await expect.poll(() => history.some((row) => row.kind === "settings" && row.id === "checkin:" + dateKey(noon))).toBe(true);
  await expect(page.getByTestId("current-streak")).toContainText("2");
  await expect(page.getByLabel("Мотивация на сегодня")).toBeVisible();
  await page.getByRole("button", { name: "Закрыть мотивацию" }).click();
  await page.reload();
  await expect(page.getByTestId("current-streak")).toBeVisible();
  await expect(page.getByLabel("Мотивация на сегодня")).toHaveCount(0);

  await page.getByRole("button", { name: "Фокус", exact: true }).click();
  await expect(page.getByTestId("today-pomodoros")).toHaveText("0");
  await page.getByRole("button", { name: "Start", exact: true }).click();
  await expect
    .poll(() => page.evaluate(() => window.testTones))
    .toEqual([659.25, 880]);
  await page.clock.fastForward(1501000);
  await expect(page.getByTestId("today-pomodoros")).toHaveText("1");
  await expect.poll(() => saved).toMatchObject({
    seconds: 1500,
    duration: 1500,
    completed: true,
  });
  await expect
    .poll(() => page.evaluate(() => window.testTones))
    .toEqual([659.25, 880, 523.25, 659.25, 783.99]);
  await page.getByRole("checkbox", { name: "Звуки таймера" }).uncheck();
  await expect(
    page.getByRole("button", { name: "Проверить звук" }),
  ).toHaveCount(0);
  await page.getByRole("button", { name: "Start", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Pause", exact: true }),
  ).toBeVisible();
  expect(await page.evaluate(() => window.testTones)).toHaveLength(5);
  await page.getByRole("button", { name: "Обзор", exact: true }).click();
  await expect(page.getByTestId("current-streak")).toContainText("2");
});
