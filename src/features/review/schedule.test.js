import assert from "node:assert/strict";
import test from "node:test";
import { buildReviewQueue, nextReviewState, REVIEW_INTERVALS, reviewSourceLinks } from "./schedule.js";
import { reviewBank } from "./review-bank.js";
import courseManifest from "../../../content/courses/ml-foundations.json" with { type: "json" };

const now = Date.parse("2026-12-17T12:00:00Z");
const course = {
  id: "ml-foundations",
  lessons: [{ id: "lesson-1", tasks: [{ id: "task-a" }, { id: "task-b", optional: true }] }],
};
const bank = [{ id: "review-a", lessonId: "lesson-1", title: "Task" }];

test("review becomes due seven days after all required lesson tasks are completed", () => {
  const completedAt = new Date(now - 8 * 86400000).toISOString();
  const records = { "task:task-a": true, "task-date:task-a": completedAt };
  const queue = buildReviewQueue(course, records, bank, {}, now);
  assert.equal(queue.due.length, 1);
  assert.equal(queue.due[0].id, "review-a");
  assert.equal(queue.completedLessons, 1);
});

test("review is not scheduled from an unchecked lesson or missing completion date", () => {
  assert.equal(buildReviewQueue(course, {}, bank, {}, now).due.length, 0);
  assert.equal(buildReviewQueue(course, { "task:task-a": true }, bank, {}, now).due.length, 0);
});

test("review progress advances through 7, 14, 30, 60, 90 and 180 day intervals", () => {
  let state = {};
  const expected = [14, 30, 60, 90, 180, 180];
  for (const days of expected) {
    state = nextReviewState(state, "good", now);
    assert.equal(Date.parse(state.nextDueAt), now + days * 86400000);
  }
  assert.deepEqual(REVIEW_INTERVALS, [7, 14, 30, 60, 90, 180]);
});

test("forgotten and difficult reviews schedule an earlier retry without advancing the interval", () => {
  const first = nextReviewState({}, "again", now);
  assert.equal(Date.parse(first.nextDueAt), now + 86400000);
  assert.equal(first.intervalIndex, 0);
  const hard = nextReviewState(first, "hard", now);
  assert.equal(Date.parse(hard.nextDueAt), now + 3 * 86400000);
  assert.equal(hard.intervalIndex, 0);
});

test("every Stage 1 lesson has at least one unique, linked practical review task", () => {
  const lessonIds = new Set(courseManifest.lessons.map((lesson) => lesson.id));
  const bankIds = new Set();
  const linkedLessons = new Set();
  for (const item of reviewBank) {
    assert.ok(item.id && !bankIds.has(item.id), "review item IDs must be unique");
    assert.ok(lessonIds.has(item.lessonId), item.id + " must link to an existing Stage 1 lesson");
    assert.ok(item.prompt && item.solution && item.checks, item.id + " must include a concrete task and reference");
    bankIds.add(item.id);
    linkedLessons.add(item.lessonId);
  }
  assert.equal(linkedLessons.size, courseManifest.lessons.length);
});

test("review cards link to original lesson resources without creating new submissions", () => {
  const lessons = new Map(courseManifest.lessons.map((lesson) => [lesson.id, lesson]));
  for (const item of reviewBank) {
    const links = reviewSourceLinks(lessons.get(item.lessonId));
    assert.ok(links.length, item.id);
    if (item.sourceExercise) assert.ok(links.some((link) => link.url === item.sourceExercise.url), item.id);
  }
  const links = reviewSourceLinks(lessons.get("ml-foundations-py-53"));
  assert.ok(links.some((link) => link.url === "https://www.hackerrank.com/challenges/exceptions/problem"));
  assert.equal(new Set(links.map((link) => link.url)).size, links.length);
});
