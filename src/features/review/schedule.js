export const FIRST_REVIEW_DAYS = 14;
export const REVIEW_GAP_DAYS = 21;
export const REVIEW_COURSES = ["ml-foundations", "ml-classical"];
const DAY = 86400000;
const PREFIX = "settings:review:";

function completionDate(lesson, records) {
  const required = (lesson.tasks || []).filter((task) => !task.optional);
  const tasks = required.length ? required : lesson.tasks || [];
  if (!tasks.length || !tasks.every((task) => records["task:" + task.id] === true)) return null;
  const dates = tasks.map((task) => Date.parse(records["task-date:" + task.id] || ""));
  return dates.every(Number.isFinite) ? Math.max(...dates) : null;
}

function used(state) {
  return state?.version === 2 && ["completed", "skipped"].includes(state.status) &&
    Number.isFinite(Date.parse(state.lastReviewedAt || ""));
}

// One shared, non-blocking reinforcement slot across enrolled stages. Each
// authored exercise is used only once; the next slot waits from the last action,
// not the original due date, so missed weeks never become a catch-up queue.
export function reviewSummary(courses, records, bank, now = Date.now()) {
  const eligible = (Array.isArray(courses) ? courses : [courses]).filter(
    (course) => REVIEW_COURSES.includes(course?.id) && Array.isArray(course.lessons),
  );
  const lessons = new Map(eligible.flatMap((course) =>
    course.lessons.map((lesson) => [lesson.id, { lesson, course }])));
  const byId = new Map(bank.map((item) => [item.id, item]));
  let lastAction = -Infinity;
  const stageHistory = new Map();
  const moduleHistory = new Map();
  for (const [key, state] of Object.entries(records)) {
    if (!key.startsWith(PREFIX)) continue;
    const time = Date.parse(state?.lastReviewedAt || "");
    if (!Number.isFinite(time)) continue;
    // Legacy ratings can postpone a new slot but never consume a new exercise.
    if (state.version === 1 || used(state)) lastAction = Math.max(lastAction, time);
    if (!used(state)) continue;
    const item = byId.get(key.slice(PREFIX.length));
    if (!item) continue;
    stageHistory.set(item.courseId, Math.max(time, stageHistory.get(item.courseId) ?? -Infinity));
    const group = item.courseId + ":" + item.module;
    moduleHistory.set(group, Math.max(time, moduleHistory.get(group) ?? -Infinity));
  }

  const scheduled = bank.flatMap((item) => {
    const owner = lessons.get(item.lessonId);
    if (!owner || item.courseId !== owner.course.id || used(records[PREFIX + item.id])) return [];
    const completedAt = completionDate(owner.lesson, records);
    if (completedAt === null) return [];
    const firstDue = completedAt + FIRST_REVIEW_DAYS * DAY;
    const dueAt = Math.max(firstDue, lastAction + REVIEW_GAP_DAYS * DAY);
    return [{
      ...item,
      stage: owner.course.stage_number || REVIEW_COURSES.indexOf(owner.course.id) + 1,
      dueAt,
      firstDue,
    }];
  });

  // Once a slot opens, later-eligible exercises cannot displace that slot.
  // Among exercises eligible at its opening, prefer the least recently served
  // stage/module, then original due date and stable authored order.
  const slotDue = scheduled.length ? Math.min(...scheduled.map((item) => item.dueAt)) : null;
  const due = scheduled.filter((item) => item.dueAt === slotDue && item.dueAt <= now).sort((a, b) => {
    const compareAge = (left, right) => left === right ? 0 : left < right ? -1 : 1;
    return compareAge(stageHistory.get(a.courseId) ?? -Infinity, stageHistory.get(b.courseId) ?? -Infinity)
      || compareAge(moduleHistory.get(a.courseId + ":" + a.module) ?? -Infinity, moduleHistory.get(b.courseId + ":" + b.module) ?? -Infinity)
      || a.firstDue - b.firstDue;
  });
  const active = due[0];
  return {
    session: active ? [active] : [],
    nextDueAt: active ? null : slotDue,
    courses: eligible.map((course) => course.id),
  };
}

export function completeReview(status, now = Date.now()) {
  if (!["completed", "skipped"].includes(status)) throw new Error("Invalid review status");
  return { version: 2, status, lastReviewedAt: new Date(now).toISOString() };
}
