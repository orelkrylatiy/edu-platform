import assert from "node:assert/strict";
import test from "node:test";
import { buildReviewQueue, nextReviewState, REVIEW_INTERVALS } from "./schedule.js";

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
