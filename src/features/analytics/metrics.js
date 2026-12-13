import { dateKey, progress, lessonComplete, streakSummary, rubricScore } from "../../learning.js";

function daysBack(anchor, count) {
  return Array.from({ length: count }, (_, i) => {
    const date = new Date(anchor.getFullYear(), anchor.getMonth(), anchor.getDate() - count + i + 1);
    return dateKey(date);
  });
}
function taskDay(value) {
  if (typeof value !== "string") return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : dateKey(date);
}
export function collectMetrics(records, course, anchor = new Date(), period = 7) {
  const keys = daysBack(anchor, period);
  const buckets = Object.fromEntries(keys.map((key) => [key, { key, seconds: 0, sessions: 0, tasks: 0 }]));
  const units = [...(course?.lessons || []), ...(course?.practice || [])];
  const lessonIds = new Set(units.map((unit) => unit.id));
  const taskIds = new Set(units.flatMap((unit) => unit.tasks.map((task) => task.id)));
  const allDays = {};
  for (const [key, value] of Object.entries(records)) {
    if (key.startsWith("session:") && value && Number.isFinite(value.seconds) && value.seconds > 0 && value.duration !== 300 &&
        typeof value.date === "string" && value.date <= dateKey(anchor) &&
        (!course || value.course === course.id || (!value.course && lessonIds.has(value.lesson)))) {
      allDays[value.date] = (allDays[value.date] || 0) + value.seconds;
      if (buckets[value.date]) {
        buckets[value.date].seconds += value.seconds;
        buckets[value.date].sessions++;
      }
    }
    if (key.startsWith("task-date:")) {
      const id = key.slice(10);
      const day = taskDay(value);
      if (records["task:" + id] === true && (!course || taskIds.has(id)) && buckets[day]) buckets[day].tasks++;
    }
  }
  const days = Object.values(buckets);
  const seconds = days.reduce((sum, day) => sum + day.seconds, 0);
  const sessions = days.reduce((sum, day) => sum + day.sessions, 0);
  const tasks = days.reduce((sum, day) => sum + day.tasks, 0);
  const active = days.filter((day) => day.seconds > 0 || day.tasks > 0).length;
  return { days, seconds, sessions, tasks, active, streak: streakSummary(allDays, anchor), best: days.reduce((best, day) => day.seconds > best.seconds ? day : best, days[0]) };
}

export function courseForecast(course, records, anchor = new Date()) {
  if (!course) return null;
  const stats = progress(course, records);
  const remaining = course.lessons.reduce((sum, lesson) => {
    const tasks = lesson.tasks.filter((task) => !task.optional);
    const undone = tasks.filter((task) => records["task:" + task.id] !== true).length;
    return sum + (tasks.length ? (lesson.minutes || 0) * undone / tasks.length : 0);
  }, 0);
  const recent = collectMetrics(records, course, anchor, 28);
  const focusDays = recent.days.filter((day) => day.seconds > 0).length;
  const datedRequired = course.lessons.flatMap((lesson) => lesson.tasks.filter((task) => !task.optional))
    .filter((task) => records["task:" + task.id] === true && recent.days.some((day) => day.key === taskDay(records["task-date:" + task.id]))).length;
  // Calendar-day pace includes rest days; do not extrapolate on a single session.
  const tasksPerWeek = datedRequired / 4;
  const minutesPerWeek = recent.seconds / 60 / 4;
  const daysByTasks = datedRequired >= 3 && focusDays >= 3 && stats.total > stats.done ? Math.ceil((stats.total - stats.done) / (datedRequired / 28)) : null;
  const daysByTime = focusDays >= 3 && remaining > 0 && minutesPerWeek > 0 ? Math.ceil(remaining / (minutesPerWeek / 7)) : null;
  const estimate = daysByTasks ?? daysByTime;
  const eta = estimate !== null && estimate <= 3650 ? dateKey(new Date(anchor.getFullYear(), anchor.getMonth(), anchor.getDate() + estimate)) : null;
  const skillRatings = course.skills.map((skill) => ({ skill, score: records["skill:" + course.id + ":" + skill] })).filter((item) => Number.isInteger(item.score));
  const completedLessons = course.lessons.filter((lesson) => lessonComplete(lesson, records)).length;
  const modules = Object.entries(course.lessons.reduce((map, lesson) => {
    const module = lesson.module || "—";
    const group = map[module] || { total: 0, done: 0 };
    for (const task of lesson.tasks.filter((item) => !item.optional)) {
      group.total++;
      if (records["task:" + task.id] === true) group.done++;
    }
    map[module] = group;
    return map;
  }, Object.create(null))).map(([name, value]) => ({ name, ...value }));
  const rubric = (course.rubric || []).map((item) => ({ title: item.title, max: item.max ?? 2, score: rubricScore(course, item, records) })).filter((item) => Number.isInteger(item.score));
  return { ...stats, modules, rubric, remaining: Math.round(remaining), tasksPerWeek, minutesPerWeek, focusDays, datedRequired, eta, estimate, method: daysByTasks !== null ? "tasks" : "time", skillRatings, completedLessons };
}

/** A scenario for finishing additional preparation, not a hiring prediction. */
export function preparationDate(forecast, hours, anchor = new Date()) {
  if (!forecast || !Number.isFinite(hours) || hours < 0 || forecast.focusDays < 3 || forecast.minutesPerWeek <= 0) return null;
  const coreDone = forecast.total > 0 && forecast.done === forecast.total;
  if (!coreDone && !forecast.eta) return null;
  const days = (coreDone ? 0 : forecast.estimate) + Math.ceil(hours * 60 / (forecast.minutesPerWeek / 7));
  if (days > 3650) return null;
  return dateKey(new Date(anchor.getFullYear(), anchor.getMonth(), anchor.getDate() + days));
}
