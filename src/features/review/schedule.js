export const REVIEW_INTERVALS = [7, 14, 30, 60, 90, 180];
export const DAILY_REVIEW_LIMIT = 5;
export const REVIEW_COURSES = ["ml-foundations", "ml-classical"];

const DAY = 86400000;

function requiredTasks(lesson) {
  const required = (lesson?.tasks || []).filter((task) => !task.optional);
  return required.length ? required : lesson?.tasks || [];
}

function completionDate(lesson, records) {
  const tasks = requiredTasks(lesson);
  if (!tasks.length || !tasks.every((task) => records["task:" + task.id] === true)) return null;
  const dates = tasks.map((task) => records["task-date:" + task.id]);
  if (dates.some((value) => !value)) return null;
  const timestamps = dates.map((value) => Date.parse(value));
  if (timestamps.some((value) => !Number.isFinite(value))) return null;
  return Math.max(...timestamps);
}

// Both enrolled ML stages share one queue. A catalog-only stage cannot produce due cards.
export function buildReviewQueue(courses, records, bank, states = {}, now = Date.now()) {
  const eligible = (Array.isArray(courses) ? courses : [courses]).filter(
    (course) => REVIEW_COURSES.includes(course?.id) && Array.isArray(course.lessons),
  );
  const lessons = new Map(eligible.flatMap((course) =>
    course.lessons.map((lesson) => [lesson.id, { lesson, course }])));
  const completed = new Map([...lessons].map(([id, { lesson }]) => [id, completionDate(lesson, records)]));
  const scheduled = bank.flatMap((item) => {
    const owner = lessons.get(item.lessonId);
    if (!owner || (item.courseId && item.courseId !== owner.course.id)) return [];
    const completedAt = completed.get(item.lessonId);
    if (completedAt === null) return [];
    const state = states[item.id] || {};
    const storedDue = Date.parse(state.nextDueAt || "");
    const firstDue = completedAt + REVIEW_INTERVALS[0] * DAY;
    const dueAt = Number.isFinite(storedDue) ? Math.max(firstDue, storedDue) : firstDue;
    return [{ ...item, courseId: owner.course.id, stage: owner.course.stage_number || REVIEW_COURSES.indexOf(owner.course.id) + 1, completedAt, dueAt, state, overdueDays: Math.max(0, Math.floor((now - dueAt) / DAY)) }];
  }).sort((a, b) => a.dueAt - b.dueAt || a.id.localeCompare(b.id));
  return {
    due: scheduled.filter((item) => item.dueAt <= now),
    upcoming: scheduled.filter((item) => item.dueAt > now),
    completedLessons: [...completed.values()].filter((date) => date !== null).length,
    totalLessons: lessons.size,
    courses: eligible.map((course) => ({
      id: course.id,
      stage: course.stage_number || REVIEW_COURSES.indexOf(course.id) + 1,
      total: course.lessons.length,
      completed: course.lessons.filter((lesson) => completed.get(lesson.id) !== null).length,
      due: scheduled.filter((item) => item.courseId === course.id && item.dueAt <= now).length,
    })),
  };
}

/** Shared by sidebar and review page: one cap across stages, no same-day repeat.
 * Prefer diverse modules, then fill the remaining places from the oldest overdue cards.
 * Existing and retired state records count towards today's cap but never mark a new card as reviewed.
 */
export function reviewSummary(courses, records, bank, now = Date.now()) {
  const states = Object.fromEntries(bank.map((item) => [item.id, records["settings:review:" + item.id] || {}]));
  const queue = buildReviewQueue(courses, records, bank, states, now);
  const day = new Date(now).toDateString();
  const ratedToday = new Set(Object.entries(records).flatMap(([key, value]) =>
    key.startsWith("settings:review:") && value?.lastReviewedAt &&
    new Date(value.lastReviewedAt).toDateString() === day ? [key.slice("settings:review:".length)] : []));
  const available = queue.due.filter((item) => !ratedToday.has(item.id));
  const remaining = Math.max(0, DAILY_REVIEW_LIMIT - ratedToday.size);
  const selected = [];
  const selectedIds = new Set();
  const modules = new Set(bank.filter((item) => ratedToday.has(item.id)).map((item) => item.courseId + ':' + item.module));
  for (const item of available) {
    if (selected.length >= remaining) break;
    const group = item.courseId + ":" + item.module;
    if (modules.has(group)) continue;
    modules.add(group);
    selectedIds.add(item.id);
    selected.push(item);
  }
  for (const item of available) {
    if (selected.length >= remaining) break;
    if (selectedIds.has(item.id)) continue;
    selectedIds.add(item.id);
    selected.push(item);
  }
  return { ...queue, session: selected, dueCount: available.length,
    completedToday: ratedToday.size, todayTarget: Math.min(DAILY_REVIEW_LIMIT, ratedToday.size + available.length),
    dailyLimit: DAILY_REVIEW_LIMIT };
}

export function nextReviewState(previous = {}, rating, now = Date.now()) {
  const index = Math.max(0, Math.min(REVIEW_INTERVALS.length - 1, Number.isInteger(previous.intervalIndex) ? previous.intervalIndex : 0));
  // A forgotten item starts the ladder again; a difficult item steps back.
  const nextIndex = rating === "good" ? Math.min(index + 1, REVIEW_INTERVALS.length - 1) : rating === "hard" ? Math.max(0, index - 1) : 0;
  const delay = rating === "good" ? REVIEW_INTERVALS[nextIndex] : rating === "hard" ? 3 : 1;
  return {
    version: 1,
    intervalIndex: nextIndex,
    nextDueAt: new Date(now + delay * DAY).toISOString(),
    lastReviewedAt: new Date(now).toISOString(),
    lastRating: rating,
    attempts: (previous.attempts || 0) + 1,
  };
}

/** Links to the original lesson resources, not invented external copies of the review. */
export function reviewSourceLinks(lesson) {
  if (!lesson) return [];
  const sources = [...(lesson.tasks || []).filter((task) => task.type === "practice"),
    ...(lesson.tasks || []).filter((task) => task.type !== "practice"),
    { text: lesson.body || "" }];
  const links = new Map();
  for (const { text = "" } of sources) {
    for (const match of text.matchAll(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g)) {
      if (!links.has(match[2])) links.set(match[2], { label: match[1], url: match[2] });
    }
  }
  return [...links.values()];
}
