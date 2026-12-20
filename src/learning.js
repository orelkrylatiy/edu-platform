export function dateKey(date = new Date()) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}
export function progress(course, records) {
  const tasks = course.lessons.flatMap((lesson) =>
    lesson.tasks.filter((task) => !task.optional),
  );
  const done = tasks.filter(
    (task) => records["task:" + task.id] === true,
  ).length;
  const gates = tasks.filter((task) => task.type === "gate");
  return {
    total: tasks.length,
    done,
    percent: tasks.length ? Math.round((done / tasks.length) * 100) : 0,
    gates: gates.length,
    passed: gates.filter((task) => records["task:" + task.id] === true).length,
  };
}
export function lessonComplete(lesson, records) {
  const required = lesson.tasks.filter((task) => !task.optional);
  const tracked = required.length ? required : lesson.tasks;
  return (
    tracked.length > 0 &&
    tracked.every((task) => records["task:" + task.id] === true)
  );
}
// Theory-only electives are linked from their source lesson, not assigned as practice.
export function isReadingOnly(unit) {
  return Boolean(unit?.route_after && unit.tasks?.length && unit.tasks.every((task) => task.optional && task.type === "theory"));
}
export function practiceUnits(course) {
  return (course?.practice || []).filter((unit) => !isReadingOnly(unit));
}
// Unanchored practice stays in the catalog; legacy courses retain their route.
export function studyRoute(course) {
  const practice = practiceUnits(course);
  return (course?.lessons || []).flatMap((lesson) => [
    lesson,
    ...practice.filter((unit) => unit.route_after === lesson.id),
  ]);
}
export function practiceCovered(unit, records) {
  return Boolean(unit?.reuse_task_id && records["task:" + unit.reuse_task_id] === true);
}
export function routeSkipped(unit, records) {
  return Boolean(unit?.route_after && unit.tasks.every((task) => task.optional) &&
    records["settings:route-skip:" + unit.id] === true);
}
export function nextStudyLesson(course, records) {
  const lessons = course?.lessons || [];
  const required = lessons.filter((lesson) =>
    lesson.tasks.some((task) => !task.optional),
  );
  if (course?.practice?.some((unit) => unit.route_after)) {
    return studyRoute(course).find((unit) =>
      (unit.route_after || required.includes(unit) || !required.length) &&
      (!unit.route_after || lessons.some((lesson) =>
        lesson.id === unit.route_after && lessonComplete(lesson, records),
      )) &&
      !lessonComplete(unit, records) &&
      !practiceCovered(unit, records) &&
      !routeSkipped(unit, records),
    );
  }
  const route = required.length ? required : lessons;
  return (
    route.find((lesson) => !lessonComplete(lesson, records)) || route.at(-1)
  );
}
export function activity(records) {
  const days = {};
  Object.entries(records).forEach(([key, value]) => {
    if (key.startsWith("session:") && value && Number.isFinite(value.seconds)) {
      days[value.date] = (days[value.date] || 0) + value.seconds;
    }
  });
  return days;
}

/** A streak day requires at least 25 minutes of recorded focus, excluding breaks. */
export const STREAK_MIN_SECONDS = 25 * 60;
export function streakActivity(records) {
  const totals = {};
  for (const [key, value] of Object.entries(records)) {
    if (!key.startsWith("session:") || !Number.isFinite(value?.seconds) ||
        value.seconds <= 0 || value.duration === 300 || typeof value.date !== "string") continue;
    const parsed = new Date(value.date + "T12:00:00");
    if (!Number.isFinite(parsed.getTime()) || dateKey(parsed) !== value.date) continue;
    totals[value.date] = (totals[value.date] || 0) + value.seconds;
  }
  return Object.fromEntries(Object.entries(totals).filter(([, seconds]) => seconds >= STREAK_MIN_SECONDS));
}
export function monthCells(year, month) {
  const first = new Date(year, month, 1);
  const padding = (first.getDay() + 6) % 7;
  return [
    ...Array(padding).fill(null),
    ...Array.from(
      { length: new Date(year, month + 1, 0).getDate() },
      (_, i) => new Date(year, month, i + 1),
    ),
  ];
}
export function remaining(timer, now = Date.now()) {
  return timer.end
    ? Math.max(
        0,
        Math.min(timer.left ?? Infinity, Math.ceil((timer.end - now) / 1000)),
      )
    : timer.left;
}

export function getWeekDays(date = new Date()) {
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
  return Array.from({ length: 7 }, (_, index) => {
    const d = new Date(start);
    d.setDate(d.getDate() + index);
    return d;
  });
}
export function weekTotal(activity, anchor = new Date()) {
  return getWeekDays(anchor).reduce(
    (sum, d) => sum + (activity[dateKey(d)] || 0),
    0,
  );
}
export function studyStreak(activity, anchor = new Date()) {
  const date = new Date(
    anchor.getFullYear(),
    anchor.getMonth(),
    anchor.getDate(),
  );
  if (!(activity[dateKey(date)] > 0)) date.setDate(date.getDate() - 1);
  let count = 0;
  while (activity[dateKey(date)] > 0 && count < 10000) {
    count++;
    date.setDate(date.getDate() - 1);
  }
  return count;
}

export function advanceCalendar(anchor, expanded, delta) {
  if (expanded)
    return new Date(anchor.getFullYear(), anchor.getMonth() + delta, 1);
  const date = new Date(
    anchor.getFullYear(),
    anchor.getMonth(),
    anchor.getDate(),
  );
  date.setDate(date.getDate() + delta * 7);
  return date;
}

/** Historical records are retained; only positive saved focus time earns a day. */
export function streakSummary(days, anchor = new Date()) {
  const today = dateKey(anchor);
  const keys = Object.keys(days)
    .filter((key) => key <= today && days[key] > 0)
    .sort();
  let best = 0;
  let run = 0;
  let previous = "";
  for (const key of keys) {
    const day = new Date(key + "T12:00:00");
    if (Number.isNaN(day.getTime()) || dateKey(day) !== key) continue;
    day.setDate(day.getDate() - 1);
    run = dateKey(day) === previous ? run + 1 : 1;
    best = Math.max(best, run);
    previous = key;
  }
  return {
    current: studyStreak(days, anchor),
    best,
    activeDays: keys.length,
    todayDone: days[today] > 0,
    week: getWeekDays(anchor).map((day) => {
      const key = dateKey(day);
      return {
        key,
        day,
        done: key <= today && days[key] > 0,
        today: key === today,
        future: key > today,
      };
    }),
  };
}

/** A Pomodoro is a fully completed focus timer, not a break or an early save. */
export function focusSummary(records, anchor = new Date()) {
  const today = dateKey(anchor);
  let sessions = 0;
  let completed = 0;
  let seconds = 0;
  for (const [key, value] of Object.entries(records)) {
    if (
      !key.startsWith("session:") ||
      value?.date !== today ||
      !Number.isFinite(value.seconds) ||
      value.seconds <= 0 ||
      value.duration === 300
    )
      continue;
    sessions++;
    seconds += value.seconds;
    if (
      value.completed === true ||
      (value.completed === undefined &&
        [1500, 3000, 5400].includes(value.seconds))
    )
      completed++;
  }
  return { sessions, completed, seconds };
}

// The workspace writes course-scoped rubric keys. Read old unscoped keys only
// when the scoped value has never been saved; a real zero is not missing.
export function rubricScore(course, item, records) {
  const key = "rubric:" + course.id + ":" + item.id;
  const value = Object.hasOwn(records, key) ? records[key] : records["rubric:" + item.id];
  return Number.isInteger(value) && value >= 0 && value <= item.max ? value : undefined;
}
