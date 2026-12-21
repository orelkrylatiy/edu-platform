import { test, expect } from "@playwright/test";
import { loginAsOwner } from "./helpers.js";

test("Review is a dedicated workspace destination", async ({ page }) => {
  await loginAsOwner(page);
  await page.goto("/");
  await page.getByRole("button", { name: "Повторение", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Повторение", exact: true })).toBeVisible();
  await expect(page.locator(".review-page")).toBeVisible();
});

test("review badge joins completed Stage 1 and 2 lessons and decreases after rating", async ({page}) => {
  const headers={"X-Workspace":"1"};
  const registration=await page.request.post("/api/auth/register",{headers,data:{
    username:"review_"+Date.now(),password:"review-test-password-123!",invite_code:"e2e-test-invite",remember:true,
  }});
  expect(registration.status()).toBe(201);
  for(const id of ["ml-foundations","ml-classical"]) {
    expect((await page.request.post("/api/enrollments/"+id,{headers})).ok()).toBe(true);
  }
  const courses=await (await page.request.get("/api/content")).json();
  for(const id of ["ml-foundations-py-21","ml-classical-0-1"]) {
    const lesson=courses.flatMap(c=>c.lessons).find(l=>l.id===id);
    for(const task of lesson.tasks.filter(t=>!t.optional)) {
      expect((await page.request.put("/api/state/task/"+task.id,{headers,data:{value:true}})).ok()).toBe(true);
    }
  }
  await page.clock.setFixedTime(new Date(Date.now()+8*86400000));
  await page.goto("/#/ml-classical/home");
  const badge=page.getByTestId("review-nav-badge");
  await expect(badge).toHaveText("2");
  await page.getByRole("button",{name:"Повторение",exact:true}).click();
  await expect(page.locator(".review-stage-list")).toContainText("Этап 1");
  await expect(page.locator(".review-stage-list")).toContainText("Этап 2");
  const task=page.getByTestId("review-task");
  await expect(task.getByRole("heading")).toContainText("HackerRank");
  await task.getByRole("button",{name:"Не вспомнил — показать эталон"}).click();
  await task.getByRole("button",{name:"Уверенно"}).click();
  await expect(badge).toHaveText("1");
  await expect(task.getByRole("heading")).toContainText("Python: изолировать зависимости");
  await task.getByRole("button",{name:"Открыть исходный урок"}).click();
  await expect(page.locator(".page-title")).toContainText("Рабочее окружение ML");
  await expect(page.locator(".sidebar select")).toHaveValue("ml-classical");
  await page.reload();
  await expect(badge).toHaveText("1");
});
