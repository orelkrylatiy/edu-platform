import { test, expect } from "@playwright/test";

test("streamlined route has unique practice and persists reversible deferrals", async ({
  page,
}) => {
  test.setTimeout(120000);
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
  expect(course.content_version).toBe(15);
  expect(course.lessons).toHaveLength(33);
  const endPython = course.lessons.findIndex((l) => l.id === prefix + "py-34");
  expect(endPython).toBeGreaterThan(0);
  const openModule = async (name) => {
    const group = sidebar.locator(`.module-group[data-module="${name}"]`);
    if (!(await group.evaluate((node) => node.open))) await group.locator("summary").click();
    await expect(group).toHaveAttribute("open", "");
  };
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
  await expect(route).toHaveCount(course.lessons.length + course.practice.filter(unit => unit.tasks.some(task => task.type === "practice")).length);
  await expect(sidebar.locator(".module-group")).toHaveCount(8);
  await expect(sidebar.locator(".module-group").filter({hasText:"NumPy"})).toHaveCount(1);
  await expect(sidebar.locator(".module-group").filter({hasText:"Pandas"})).toHaveCount(1);
  for (const title of ["Valid Palindrome", "Contains Duplicate", "Valid Anagram", "Two Sum", "Mock №", "Резерв: повторная проверка"]) {
    await expect(sidebar.locator(".lesson-link").filter({hasText:title})).toHaveCount(0);
  }
  for (const title of ["Valid Parentheses","Binary Search"]) {
    await expect(sidebar.locator(".lesson-link").filter({hasText:title})).toHaveCount(1);
  }
  await expect(route.filter({hasText:"Урок 24. CTE и оконные функции"})).toHaveCount(1);
  await expect(route.filter({hasText:"Урок 30. Визуальный анализ данных"})).toHaveCount(1);
  const routeTitles = await route.allTextContents();
  const dbStart = routeTitles.findIndex((title) => title.includes("Урок 24. CTE"));
  for (const [offset, title] of ["Урок 24.1.", "Урок 24.2.", "Урок 24.3.", "SQL: история событий", "Урок 25."].entries()) {
    expect(routeTitles[dbStart + offset + 1]).toContain(title);
  }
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
  await expect(page.locator(".practice-card")).toHaveCount(course.practice.filter(unit => unit.tasks.some(task => task.type === "practice")).length);
  await expect(page.getByTestId("practice-summary")).toContainText("15 заданий");
  await expect(page.getByTestId("practice-summary")).toContainText("9 привязаны к урокам");
  await expect(
    page.locator(".practice-card").filter({ hasText: "Резерв: повторная проверка" }),
  ).toHaveCount(0);
  const card = page.locator(".practice-card").filter({
    has: page.getByRole("heading", { name: "Valid Parentheses", exact: true }),
  });
  await expect(card).toContainText("Пропущено");
  await expect(card.locator(".practice-anchor")).toContainText("Урок 8.");
  await card.getByRole("button", { name: "Открыть практику" }).click();
  await expect(page.getByRole("checkbox").first()).not.toBeChecked();
  await page.getByRole("button", { name: "Вернуть в маршрут" }).click();
  await expect(
    page.getByRole("button", { name: "Пропустить факультатив" }),
  ).toBeVisible();
  await page.locator(".nav-item").filter({ hasText: "Обзор" }).click();
  await expect(page.locator(".next-card h2")).toHaveText("Valid Parentheses");

  // New core tasks appear in their original lessons; old completion is not duplicated.
  await openModule("NumPy");
  await route.filter({hasText:"Урок 14. NumPy"}).click();
  await expect(page.getByRole("link", {name:"100 NumPy Exercises №52",exact:true}).first()).toHaveAttribute("href", "https://github.com/rougier/numpy-100/blob/master/100_Numpy_exercises.md");
  await openModule("Pandas");
  await route.filter({hasText:"Урок 15. pandas"}).click();
  await expect(page.getByRole("link", {name:"Average Selling Price",exact:true}).first()).toHaveAttribute("href", "https://leetcode.com/problems/average-selling-price/");
  await openModule("SQL");
  await route.filter({hasText:"Урок 24. CTE и оконные функции"}).click();
  await expect(page.getByRole("link", {name:"Highest-Grossing Items",exact:true}).first()).toHaveAttribute("href", "https://datalemur.com/questions/sql-highest-grossing");
  await openModule("EDA");
  await route.filter({hasText:"Урок 30. Визуальный анализ данных"}).click();
  await expect(page.getByText("Demo Assignment 2, §2.4, вопрос 2.4",{exact:true}).first()).toBeVisible();
  await page.locator(".nav-item").filter({hasText:"Обзор"}).click();

  // Validate rubric in the same registered account; the suite deliberately keeps the real registration throttle.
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

  // Stage 2 can be explicitly enrolled before the Stage 1 checklist is complete.
  const mandatory = course.lessons.flatMap(l => l.tasks.filter(t => !t.optional));
  const last = mandatory.at(-1);
  expect((await (await page.request.get("/api/catalog")).json()).some(c=>c.id==="ml-classical")).toBe(true);
  await page.reload();
  const nextStage = page.getByTestId("next-stage");
  await expect(nextStage).toContainText("Classical ML");
  await expect(nextStage).toContainText("100 ч");
  await expect(nextStage).toContainText("42 уроков");
  await nextStage.getByRole("button", {name: "Начать этап 2"}).click();
  await expect(sidebar.getByRole("combobox", {name:"Активный курс"})).toHaveValue("ml-classical");
  await expect(sidebar.locator(".module-group")).toHaveCount(10);
  await expect(route).toHaveCount(42);
  await expect(route.filter({hasText:"0.2. Проверка математической готовности"})).toContainText("факультатив");
  const second = (await (await page.request.get("/api/content")).json()).find(c=>c.id==="ml-classical");
  expect(second.lessons).toHaveLength(42);
  expect(second.content_version).toBe(9);
  await mark(second.lessons[0].tasks[0]);
  await page.reload();
  await expect(sidebar.getByRole("combobox", {name:"Активный курс"})).toHaveValue("ml-classical");
  await sidebar.getByRole("combobox", {name:"Активный курс"}).selectOption(id);
  await expect(route).toHaveCount(course.lessons.length + course.practice.filter(unit => unit.tasks.some(task => task.type === "practice")).length);
  await expect(sidebar).not.toContainText("100%");
  const state = await (await page.request.get("/api/state")).json();
  expect(state.find(r=>r.kind==="task"&&r.id===last.id)?.value).not.toBe(true);
  expect(state.find(r=>r.kind==="task"&&r.id===second.lessons[0].tasks[0].id).value).toBe(true);

  // One new independent reinforcement task across enrolled stages, with long spacing.
  const recallLesson = second.lessons.find(l=>l.id==="ml-classical-1-3");
  expect(recallLesson).toBeDefined();
  for (const task of recallLesson.tasks.filter(t=>!t.optional)) await mark(task);
  const baseTime = Date.now();
  await page.clock.setFixedTime(new Date(baseTime+13*86400000));
  await page.reload();
  const badge=page.getByTestId("review-nav-badge");
  await expect(badge).toHaveCount(0);
  await page.getByRole("button",{name:"Повторение",exact:true}).click();
  await expect(page.getByTestId("review-empty")).toContainText("Следующее задание");
  await page.clock.setFixedTime(new Date(baseTime+15*86400000));
  await page.reload();
  await expect(badge).toHaveText("1");
  const reviewTask=page.getByTestId("review-task");
  await expect(reviewTask).toContainText("Этап 1");
  const firstTitle = await reviewTask.getByRole("heading").textContent();
  await expect(reviewTask.locator("textarea")).toHaveCount(0);
  await expect(reviewTask.getByText(/эталон|не вспомнил|с трудом/i)).toHaveCount(0);
  await reviewTask.getByRole("button",{name:"Выполнено",exact:true}).click();
  await expect(page.getByTestId("review-empty")).toContainText("Следующее задание");
  await expect(badge).toHaveCount(0);
  await expect(page.getByTestId("sync-status")).toHaveText("Синхронизировано");
  await page.reload();
  await expect(badge).toHaveCount(0);
  await page.clock.setFixedTime(new Date(baseTime+36*86400000+60000));
  await page.reload();
  await expect(badge).toHaveText("1");
  await expect(reviewTask).toContainText("Этап 2");
  await expect(reviewTask.getByRole("heading")).not.toHaveText(firstTitle);
  await expect(reviewTask.getByRole("heading")).toContainText("Разбиение истории клиентов");
  await reviewTask.getByRole("button",{name:"Открыть исходный урок"}).click();
  await expect(page.locator(".page-title")).toContainText("Разбиение, первый Pipeline и обобщение");
  await expect(sidebar.getByRole("combobox",{name:"Активный курс"})).toHaveValue("ml-classical");
  await page.getByRole("button",{name:"Повторение",exact:true}).click();
  await reviewTask.getByRole("button",{name:"Пропустить",exact:true}).click();
  await expect(page.getByTestId("review-empty")).toContainText("Следующее задание");
  await expect(badge).toHaveCount(0);
  await expect(page.getByTestId("sync-status")).toHaveText("Синхронизировано");
  await page.reload();
  await expect(badge).toHaveCount(0);
});

