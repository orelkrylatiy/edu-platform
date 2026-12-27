import assert from "node:assert/strict";
import test from "node:test";
import { buildReviewQueue, nextReviewState, reviewSummary, REVIEW_INTERVALS, DAILY_REVIEW_LIMIT, reviewSourceLinks } from "./schedule.js";
import { reviewBank } from "./review-bank.js";
import first from "../../../content/courses/ml-foundations.json" with { type: "json" };
import second from "../../../content/courses/ml-classical.json" with { type: "json" };
const now = Date.parse("2026-12-21T12:00:00Z");
const DAY = 86400000;
const oldDate = new Date(now - 8 * DAY).toISOString();
const course = { id: "ml-foundations", stage_number: 1, lessons: [{ id: "lesson-1", tasks: [{ id: "task-a" }, { id: "task-b", optional: true }] }] };
const stage2 = { id: "ml-classical", stage_number: 2, lessons: [{id: "lesson-2", tasks: [{id:"task-c"}]}] };
const bank = [{id:"review-a", courseId:course.id, lessonId:"lesson-1", module:"Python"}, {id:"review-b", courseId:stage2.id, lessonId:"lesson-2", module:"ML"}];
const bothComplete = { "task:task-a":true, "task-date:task-a":oldDate, "task:task-c":true, "task-date:task-c":oldDate };

test("both stages are scheduled after all required tasks and seven days; catalog-only stages excluded", () => {
  const q = buildReviewQueue([course, stage2], bothComplete, bank, {}, now);
  assert.deepEqual(q.due.map(x=>x.id), ["review-a","review-b"]);
  assert.deepEqual(q.due.map(x=>x.stage), [1,2]);
  assert.equal(q.completedLessons, 2);
  assert.equal(buildReviewQueue([course], bothComplete, bank, {}, now).due.length, 1);
  assert.equal(buildReviewQueue([{id:"ml-classical",lessons:42}], bothComplete, bank, {}, now).due.length, 0);
  const early = buildReviewQueue([course], {"task:task-a":true,"task-date:task-a":new Date(now-6*DAY).toISOString()},bank,{},now);
  assert.equal(early.due.length,0);
  assert.equal(early.upcoming.length,1);
  assert.equal(buildReviewQueue([course], {}, bank, {}, now).due.length, 0);
  assert.equal(buildReviewQueue([course], {"task:task-a":true}, bank, {}, now).due.length, 0);
});

test("interval ladder and difficult/forgotten ratings recover appropriately", () => {
  let state = {};
  for (const days of [14,30,60,90,180,180]) {
    state = nextReviewState(state,"good",now);
    assert.equal(Date.parse(state.nextDueAt),now+days*DAY);
  }
  assert.deepEqual(REVIEW_INTERVALS,[7,14,30,60,90,180]);
  const hard=nextReviewState(state,"hard",now);
  assert.equal(hard.intervalIndex,4);
  assert.equal(Date.parse(hard.nextDueAt),now+3*DAY);
  const forgot=nextReviewState(state,"again",now);
  assert.equal(forgot.intervalIndex,0);
  assert.equal(Date.parse(forgot.nextDueAt),now+DAY);
  assert.equal(Date.parse(nextReviewState(forgot,"good",now+DAY).nextDueAt),now+15*DAY);
});

test("one daily cap across stages, diverse modules, and no repeat on the same day", () => {
  const all=[...Array.from({length:7},(_,i)=>({id:"a"+i,courseId:course.id,lessonId:"lesson-1",module:"Python"})),bank[1]];
  let q=reviewSummary([course,stage2],bothComplete,all,now);
  assert.equal(q.session.length,DAILY_REVIEW_LIMIT);
  assert.equal(q.dueCount,8);
  assert.ok(q.session.some(x=>x.courseId===stage2.id));
  const rated={"settings:review:a0":nextReviewState({},"good",now)};
  q=reviewSummary([course,stage2],{...bothComplete,...rated},all,now);
  assert.equal(q.session.length,4);
  assert.equal(q.completedToday,1);
  assert.equal(q.session[0].id,"review-b"); // A new module is first even after re-computing the session.
  assert.ok(!q.session.some(x=>x.id==="a0"));
  const five=Object.fromEntries(Array.from({length:5},(_,i)=>["settings:review:retired-"+i,nextReviewState({},"good",now)]));
  q=reviewSummary([course,stage2],{...bothComplete,...five},all,now);
  assert.equal(q.session.length,0);
  assert.equal(q.dueCount,8);
});

test("every review points to an original exercise and never contains platform-written questions or solutions", () => {
  const ids = new Set(), skills = new Set(), sources = new Set();
  for (const item of reviewBank) {
    assert.ok(!ids.has(item.id), item.id); ids.add(item.id);
    assert.ok(item.skill && !skills.has(item.skill), item.skill); skills.add(item.skill);
    const course = [first, second].find(c => c.id === item.courseId);
    assert.ok(course?.lessons.some(l => l.id === item.lessonId), item.lessonId);
    assert.equal(item.sourceKind, "exercise", item.id);
    assert.equal(item.reviewMode, "original_exercise", item.id);
    assert.equal(item.solution, undefined, item.id);
    assert.equal(item.checks, undefined, item.id);
    assert.equal(item.starter, undefined, item.id);
    assert.equal(item.prompt, "Открой оригинальное упражнение и выполни только указанный раздел на сайте автора. Сверься с проверкой или решением автора.");
    const source = item.sourceExercise;
    assert.ok(source?.label && source.scope && new URL(source.url).protocol === "https:", item.id);
    const key = source.url + "#" + source.scope;
    assert.ok(!sources.has(key), key); sources.add(key);
  }
  assert.equal(reviewBank.filter(i => i.courseId === first.id).length, 7);
  assert.equal(reviewBank.filter(i => i.courseId === second.id).length, 6);
  assert.ok(!ids.has("sql-intro-schema"));
});

test("review exercises must not duplicate any assigned practice or assessment across either ML stage", () => {
  const normalize = (raw) => {
    const url = new URL(raw);
    return url.hostname.replace(/^www\./, "") + url.pathname.replace(/\/$/, "").replace(/\/problem$/, "");
  };
  const assigned = new Set();
  for (const course of [first, second]) {
    for (const lesson of [...course.lessons, ...(course.practice || [])]) {
      for (const task of lesson.tasks.filter(t => t.type !== "theory")) {
        for (const url of task.text.match(/https?:\/\/[^\s)\]>]+/g) || []) assigned.add(normalize(url));
        if (task.provenance?.url) assigned.add(normalize(task.provenance.url));
      }
    }
  }
  for (const card of reviewBank) {
    assert.ok(!assigned.has(normalize(card.sourceExercise.url)), card.id + ": already assigned in the curriculum");
  }
});

test("lesson resources are deduplicated and separate from original-source metadata",()=>{
  const links=reviewSourceLinks(first.lessons.find(l=>l.id==="ml-foundations-py-53"));
  assert.ok(links.some(l=>l.url==="https://www.hackerrank.com/challenges/exceptions/problem"));
  assert.equal(new Set(links.map(l=>l.url)).size,links.length);
  const source=reviewBank.find(i=>i.id==="r1-divmod");
  assert.ok(source.sourceExercise.url.endsWith("/python-mod-divmod/problem"));
});


test("Stage 2 v4 has a source-first curriculum and explicit project exceptions", () => {
  assert.equal(second.lessons.length, 42);
  assert.equal(second.lessons.reduce((sum, lesson) => sum + lesson.minutes, 0), 6000);
  assert.equal(second.reviewed, false);
  const tasks = second.lessons.flatMap((lesson) => lesson.tasks);
  const ids = [...second.lessons.map((lesson) => lesson.id), ...tasks.map((task) => task.id)];
  assert.equal(new Set(ids).size, ids.length);
  const practice = tasks.filter((task) => task.type === "practice");
  assert.equal(practice.length, 40);
  assert.equal(tasks.filter((task) => task.type === "assessment").length, 3);
  const counts = {};
  for (const task of practice) {
    const source = task.provenance;
    assert.ok(source?.label && source.scope, task.id);
    assert.equal(new URL(source.url).protocol, "https:", task.id);
    assert.ok(["exercise", "author_lab", "author_example", "project"].includes(source.kind), task.id);
    counts[source.kind] = (counts[source.kind] || 0) + 1;
    if (source.kind === "project") {
      assert.equal(new URL(source.url).hostname, "archive.ics.uci.edu", task.id);
      assert.equal(source.solution_url, undefined, task.id);
    } else {
      assert.equal(new URL(source.solution_url).protocol, "https:", task.id);
      assert.ok(task.text.includes(source.url) && task.text.includes(source.scope), task.id);
    }
  }
  assert.deepEqual(counts, { author_example: 6, author_lab: 5, exercise: 17, project: 12 });
  const cards = reviewBank.filter((item) => item.courseId === second.id);
  assert.equal(cards.length, 6);
  for (const card of cards) {
    assert.equal(card.reviewMode, "original_exercise", card.id);
    assert.equal(new URL(card.sourceExercise.solutionUrl).protocol, "https:", card.id);
  }
});
