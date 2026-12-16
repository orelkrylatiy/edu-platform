import { dateKey, progress, lessonComplete, streakSummary, streakActivity, rubricScore } from "../../learning.js";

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
  return { days, seconds, sessions, tasks, active, streak: streakSummary(streakActivity(records), anchor), best: days.reduce((best, day) => day.seconds > best.seconds ? day : best, days[0]) };
}

export function courseSnapshot(course, records) {
  if (!course) return null;
  const stats = progress(course, records);
  const requiredLessons = course.lessons.filter((lesson) => lesson.tasks.some((task) => !task.optional));
  const completedLessons = requiredLessons.filter((lesson) => lessonComplete(lesson, records)).length;
  const skillRatings = course.skills.map((skill) => ({ skill, score: records["skill:" + course.id + ":" + skill] })).filter((item) => Number.isInteger(item.score));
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
  return { ...stats, modules, rubric, skillRatings, completedLessons, totalLessons: requiredLessons.length };
}
