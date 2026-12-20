export const REVIEW_INTERVALS = [7, 14, 30, 60, 90, 180];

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

export function buildReviewQueue(course, records, bank, states = {}, now = Date.now()) {
  if (!course || course.id !== "ml-foundations") return { due: [], upcoming: [], completedLessons: 0, totalLessons: 0 };
  const lessons = new Map((course.lessons || []).map((lesson) => [lesson.id, lesson]));
  const completed = (course.lessons || []).filter((lesson) => completionDate(lesson, records) !== null);
  const scheduled = bank.flatMap((item) => {
    const lesson = lessons.get(item.lessonId);
    if (!lesson) return [];
    const completedAt = completionDate(lesson, records);
    if (completedAt === null) return [];
    const state = states[item.id] || {};
    const dueAt = Number.isFinite(Date.parse(state.nextDueAt || "")) ? Date.parse(state.nextDueAt) : completedAt + REVIEW_INTERVALS[0] * DAY;
    return [{ ...item, completedAt, dueAt, state, overdueDays: Math.max(0, Math.floor((now - dueAt) / DAY)) }];
  }).sort((a, b) => a.dueAt - b.dueAt || a.id.localeCompare(b.id));
  return {
    due: scheduled.filter((item) => item.dueAt <= now),
    upcoming: scheduled.filter((item) => item.dueAt > now).sort((a, b) => a.dueAt - b.dueAt),
    completedLessons: completed.length,
    totalLessons: course.lessons?.length || 0,
  };
}

export function nextReviewState(previous = {}, rating, now = Date.now()) {
  const index = Math.max(0, Math.min(REVIEW_INTERVALS.length - 1, Number.isInteger(previous.intervalIndex) ? previous.intervalIndex : 0));
  const nextIndex = rating === "good" ? Math.min(index + 1, REVIEW_INTERVALS.length - 1) : index;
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
