import assert from "node:assert/strict";
import test from "node:test";
import {
  activity,
  streakActivity,
  streakSummary,
  lessonComplete,
  nextStudyLesson,
  monthCells,
  progress,
  remaining,
} from "./learning.js";
const course = {
  id: "test-course",
  skills: [],
  rubric: [],
  lessons: [
    {
      tasks: [
        { id: "a" },
        { id: "b", type: "gate" },
        { id: "c", optional: true },
      ],
    },
  ],
};
test("optional tasks do not reduce progress", () => {
  const records = { "task:a": true, "task:b": true };
  assert.equal(progress(course, records).percent, 100);
  assert.equal(progress(course, records).passed, 1);
  assert.equal(lessonComplete(course.lessons[0], records), true);
});
test("calendar and sessions", () => {
  assert.equal(monthCells(2024, 1).filter(Boolean).length, 29);
  assert.equal(
    activity({
      "session:1": { date: "2026-11-26", seconds: 1500 },
      "session:2": { date: "2026-11-26", seconds: 60 },
    })["2026-11-26"],
    1560,
  );
});
test("timer uses absolute deadline", () => {
  assert.equal(remaining({ end: 5000, left: 20 }, 2500), 3);
  assert.equal(remaining({ end: 5000 }, 8000), 0);
});

import { getWeekDays, weekTotal, studyStreak } from "./learning.js";
test("week starts on Monday even across month", () => {
  const dates = getWeekDays(new Date(2026, 10, 1));
  assert.equal(dates[0].getDay(), 1);
  assert.equal(dates[0].getDate(), 26);
  assert.equal(dates[6].getDate(), 1);
});
test("weekly seconds use active week only", () => {
  const entries = { "2026-10-26": 1500, "2026-11-01": 3000, "2026-11-02": 100 };
  assert.equal(weekTotal(entries, new Date(2026, 10, 1)), 4500);
});
test("streak allows today to be unfinished", () => {
  assert.equal(
    studyStreak(
      { "2026-11-24": 100, "2026-11-25": 100 },
      new Date(2026, 10, 26),
    ),
    2,
  );
  assert.equal(studyStreak({}, new Date(2026, 10, 26)), 0);
});

import { advanceCalendar } from "./learning.js";
test("month navigation never skips February after January 31", () => {
  const next = advanceCalendar(new Date(2027, 0, 31), true, 1);
  assert.equal(next.getFullYear(), 2027);
  assert.equal(next.getMonth(), 1);
  assert.equal(next.getDate(), 1);
});

test("timer cannot display more than its starting remainder", () => {
  assert.equal(remaining({ end: 10000, left: 5 }, 4500), 5);
});

import { focusSummary } from "./learning.js";

test("streak preserves yesterday until midnight and tracks historical best", () => {
  const days = {
    "2026-12-01": 60,
    "2026-12-02": 60,
    "2026-12-03": 60,
    "2026-12-07": 1500,
    "2026-12-10": 1500,
  };
  const summary = streakSummary(days, new Date(2026, 11, 8));
  assert.equal(summary.current, 1);
  assert.equal(summary.best, 3);
  assert.equal(summary.activeDays, 4);
  assert.equal(summary.todayDone, false);
  assert.equal(summary.week.find((day) => day.today).done, false);
  assert.equal(
    summary.week.find((day) => day.key === "2026-12-10").done,
    false,
  );
  assert.equal(streakSummary(days, new Date(2026, 11, 9)).current, 0);
  assert.equal(
    streakSummary({ ...days, "2026-12-08": 1 }, new Date(2026, 11, 8)).current,
    2,
  );
});

test("streak handles year rollover and empty history", () => {
  assert.equal(
    streakSummary({ "2026-12-31": 1, "2027-01-01": 1 }, new Date(2027, 0, 1))
      .best,
    2,
  );
  assert.equal(streakSummary({}, new Date(2027, 0, 1)).best, 0);
});

test("daily focus counts complete timers separately from early saves and breaks", () => {
  const records = {
    "session:a": {
      date: "2026-12-08",
      seconds: 1500,
      duration: 1500,
      completed: true,
    },
    "session:b": {
      date: "2026-12-08",
      seconds: 1500,
      duration: 3000,
      completed: false,
    },
    "session:c": { date: "2026-12-08", seconds: 3000 },
    "session:d": {
      date: "2026-12-08",
      seconds: 300,
      duration: 300,
      completed: true,
    },
    "session:e": { date: "2026-12-07", seconds: 1500 },
    "session:f": { date: "2026-12-08", seconds: 0 },
    "task:a": true,
  };
  assert.deepEqual(focusSummary(records, new Date(2026, 11, 8)), {
    sessions: 3,
    completed: 2,
    seconds: 6000,
  });
});

import { fillNoise, noiseKind, noiseLevel } from "./focus-noise.js";

test("focus noise settings reject invalid values and clamp volume", () => {
  assert.equal(noiseKind("grey"), "grey");
  assert.equal(noiseKind("unexpected"), "off");
  assert.equal(noiseLevel(2), 1);
  assert.equal(noiseLevel(-1), 0);
  assert.equal(noiseLevel(NaN), 0.35);
});

test("noise buffers are finite, bounded, and silent when off", () => {
  for (const kind of ["grey", "rain", "ocean", "forest", "clock", "off"]) {
    let state = 12345;
    const samples = fillNoise(new Float32Array(4096), kind, () => {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      return state / 4294967296;
    });
    assert.ok(
      samples.every((value) => Number.isFinite(value) && Math.abs(value) <= 1),
    );
    assert.equal(
      samples.some((value) => value !== 0),
      kind !== "off",
    );
  }
});

test("recommended route skips optional-only review lessons", () => {
  const optional = {
    id: "review",
    tasks: [{ id: "optional", optional: true }],
  };
  const first = { id: "first", tasks: [{ id: "first-task", optional: false }] };
  const second = {
    id: "second",
    tasks: [{ id: "second-task", optional: false }],
  };
  const course = { lessons: [optional, first, second] };
  assert.equal(nextStudyLesson(course, {}).id, "first");
  assert.equal(
    nextStudyLesson(course, { "task:first-task": true }).id,
    "second",
  );
  assert.equal(
    nextStudyLesson(course, {
      "task:first-task": true,
      "task:second-task": true,
    }).id,
    "second",
  );
  assert.equal(nextStudyLesson({ lessons: [optional] }, {}).id, "review");
  assert.equal(nextStudyLesson(undefined, {}), undefined);
});

test("optional-only activities can be completed without affecting core progress", () => {
  const practice = {
    id: "elective",
    tasks: [
      { id: "a", optional: true },
      { id: "b", optional: true },
    ],
  };
  const course = { lessons: [{ tasks: [{ id: "required" }] }, practice] };
  assert.equal(lessonComplete(practice, {}), false);
  assert.equal(lessonComplete(practice, { "task:a": true }), false);
  assert.equal(
    lessonComplete(practice, { "task:a": true, "task:b": true }),
    true,
  );
  assert.equal(progress(course, { "task:a": true, "task:b": true }).done, 0);
  assert.equal(lessonComplete({ tasks: [] }, {}), false);
});


import { studyRoute, practiceCovered, routeSkipped } from "./learning.js";

test("integrated practice follows prerequisites, skips equivalents and supports undo", () => {
  const first = { id: "first", tasks: [{ id: "a" }] };
  const last = { id: "last", tasks: [{ id: "b" }] };
  const equivalent = { id: "equivalent", route_after: "first", reuse_task_id: "a", tasks: [{ id: "c", optional: true }] };
  const lab = { id: "lab", route_after: "first", tasks: [{ id: "d", optional: true }] };
  const final = { id: "final", route_after: "last", tasks: [{ id: "e", optional: true }] };
  const reserve = { id: "reserve", tasks: [{ id: "f", optional: true }] };
  const course = { lessons: [first, last], practice: [equivalent, lab, final, reserve] };
  assert.deepEqual(studyRoute(course).map((u) => u.id), ["first", "equivalent", "lab", "last", "final"]);
  assert.equal(nextStudyLesson(course, {}).id, "first");
  const done = { "task:a": true };
  assert.equal(practiceCovered(equivalent, done), true);
  assert.equal(lessonComplete(equivalent, done), false);
  assert.equal(nextStudyLesson(course, done).id, "lab");
  const skipped = { ...done, "settings:route-skip:lab": true };
  assert.equal(routeSkipped(lab, skipped), true);
  assert.equal(nextStudyLesson(course, skipped).id, "last");
  assert.equal(nextStudyLesson(course, { ...skipped, "settings:route-skip:lab": false }).id, "lab");
  assert.equal(nextStudyLesson(course, { ...skipped, "task:b": true }).id, "final");
  assert.equal(nextStudyLesson(course, { ...skipped, "task:b": true, "task:e": true }), undefined);
  assert.equal(progress(course, { ...skipped, "task:b": true }).percent, 100);
  assert.equal(lessonComplete(lab, skipped), false);
  assert.deepEqual(studyRoute({ lessons: [first], practice: [reserve] }), [first]);
});

test("old noise preferences migrate to the single grey option", () => {
  for (const kind of ["white", "pink", "brown"]) assert.equal(noiseKind(kind), "grey");
});

import { collectMetrics, courseSnapshot } from "./features/analytics/metrics.js";
test("statistics exclude breaks, future data and undated legacy task marks", () => {
  const course = {id:"c", skills:[], lessons:[{id:"l",minutes:60,tasks:[{id:"a"},{id:"b"}]}]};
  const records = {"task:a":true,"task:b":true,"task-date:a":"2026-12-13T12:00:00Z",
    "session:one":{course:"c",date:"2026-12-13",seconds:1500},
    "session:break":{course:"c",date:"2026-12-13",seconds:300,duration:300},
    "session:future":{course:"c",date:"2026-12-14",seconds:1500}};
  const m = collectMetrics(records, course, new Date(2026,11,13,12), 1);
  assert.equal(m.seconds,1500); assert.equal(m.tasks,1);
  const snapshot = courseSnapshot(course, records);
  assert.equal(snapshot.percent, 100);
  assert.equal(snapshot.done, 2);
  assert.equal(snapshot.completedLessons, 1);
  assert.equal(snapshot.modules[0].done, 2);
});

test("optional practice with unfinished optional anchor cannot block required work", () => {
  const optional = { id:"intro", tasks:[{id:"intro-task", optional:true}] };
  const core = { id:"core", tasks:[{id:"core-task"}] };
  const practice = { id:"lab", route_after:"intro", tasks:[{id:"lab-task", optional:true}] };
  const course = { lessons:[optional,core], practice:[practice] };
  assert.equal(nextStudyLesson(course, {}).id,"core");
  assert.equal(nextStudyLesson(course, {"task:intro-task":true}).id,"lab");
});

test("practice after an optional review does not delay the core route", () => {
  const review = { id: "review", tasks: [{ id: "r", optional: true }] };
  const core = { id: "core", tasks: [{ id: "c" }] };
  const exercise = {
    id: "exercise",
    route_after: "review",
    tasks: [{ id: "e", optional: true }],
  };
  const course = { lessons: [review, core], practice: [exercise] };
  assert.deepEqual(studyRoute(course), [review, exercise, core]);
  assert.equal(nextStudyLesson(course, {}).id, "core");
  assert.equal(nextStudyLesson(course, { "task:r": true }).id, "exercise");
  assert.equal(
    nextStudyLesson(course, { "task:r": true, "task:e": true }).id,
    "core",
  );
});


import { rubricScore } from "./learning.js";
test("course scoped rubric ratings take precedence, including zero", () => {
  const item = {id:"r",title:"Evidence",max:2};
  const course = {id:"c",skills:[],rubric:[item],lessons:[{id:"l",minutes:60,tasks:[{id:"t"}]}]};
  const records = {"rubric:r":2,"rubric:c:r":0};
  assert.equal(rubricScore(course,item,records),0);
  assert.equal(rubricScore(course,item,{"rubric:r":2}),2);
  assert.equal(rubricScore(course,item,{}),undefined);
  assert.equal(courseSnapshot(course,records).rubric[0].score,0);
});


test("streak requires 25 saved focus minutes, ignores visits and breaks", () => {
  const records = {
    "session:yesterday": { date: "2026-12-15", seconds: 1500 },
    "settings:checkin:2026-12-16": true,
    "session:partial": { date: "2026-12-16", seconds: 1499 },
    "session:break": { date: "2026-12-16", seconds: 300, duration: 300 },
  };
  assert.deepEqual(streakActivity(records), { "2026-12-15": 1500 });
  assert.equal(streakSummary(streakActivity(records), new Date(2026, 11, 16, 12)).todayDone, false);
  records["session:another"] = { date: "2026-12-16", seconds: 1 };
  const days = streakActivity(records);
  assert.equal(days["2026-12-16"], 1500);
  assert.equal(streakSummary(days, new Date(2026, 11, 16, 12)).current, 2);
});

test("pure reading is not assigned as practice; practical electives stay in route", () => {
  const lesson = { id: "base", tasks: [{ id: "base-task" }] };
  const reading = { id: "reading", route_after: "base", tasks: [{ id: "r", type: "theory", optional: true }] };
  const exercise = { id: "exercise", route_after: "base", tasks: [{ id: "e", type: "practice", optional: true }] };
  const c = { lessons: [lesson], practice: [reading, exercise] };
  assert.deepEqual(studyRoute(c), [lesson, exercise]);
  assert.equal(nextStudyLesson(c, { "task:base-task": true }).id, "exercise");
});
