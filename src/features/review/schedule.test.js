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

test("every review has a valid owning lesson, unique skill and exact source scope; all Stage 1 lessons and instructional Stage 2 modules covered", () => {
  const manifest=[first,second];
  const ids=new Set(),skills=new Set(),sources=new Set(),linked=new Map();
  for(const item of reviewBank) {
    assert.ok(!ids.has(item.id),item.id);
    assert.ok(item.skill&&!skills.has(item.skill),item.skill);
    ids.add(item.id); skills.add(item.skill);
    const course=manifest.find(c=>c.id===item.courseId);
    const lesson=course?.lessons.find(l=>l.id===item.lessonId);
    assert.ok(lesson,item.lessonId);
    assert.ok(item.prompt&&item.solution&&item.checks&&item.minutes>=1&&item.minutes<=4,item.id);
    linked.set(lesson.id,lesson);
    assert.ok(["exercise","example","reference","transfer"].includes(item.sourceKind),item.id);
    if(item.sourceKind==="transfer") {
      assert.equal(item.sourceExercise,undefined,item.id);
    } else {
      const source=item.sourceExercise;
      assert.ok(source?.label&&source.scope&&new URL(source.url).protocol==="https:",item.id);
      const key=source.url+"#"+source.scope;
      assert.ok(!sources.has(key),key); sources.add(key);
    }
  }
  assert.equal(reviewBank.filter(i=>i.courseId===first.id).length,55);
  assert.equal(reviewBank.filter(i=>i.courseId===second.id).length,20);
  assert.equal(reviewBank.filter(i=>i.sourceKind!=="transfer").length,59);
  assert.ok(first.lessons.every(l=>linked.has(l.id)));
  assert.deepEqual(new Set(second.lessons.filter(l=>linked.has(l.id)).map(l=>l.module)),new Set(second.lessons.filter(l=>l.module!=="Среда и математика").map(l=>l.module)));
  for(const id of ["py-nested-loops","py-dicts","py-lambda","py-classes","py-inheritance","pandas-filter","pandas-groupby","sql-intro-schema","sql-select-original","sql-group","sql-consolidate","sql-histogram-original","sql-db-relationships","sql-db-rollback","sql-point-in-time","stat-center","stat-distribution","stat-inference","git-workflow"]) assert.ok(ids.has(id),id);
  for(const id of ["py-input","py-conditions","py-loops","py-sequences","py-comprehension","py-zip-enumerate","py-functions","py-exceptions","numpy-shape","numpy-mask","numpy-axis","numpy-broadcast","numpy-matmul","pandas-merge","sql-filter","sql-join-basic","sql-aggregate","sql-subquery","sql-cte","eda-adult","eda-visual"]) assert.ok(!ids.has(id),id);
});

test("lesson resources are deduplicated and separate from original-source metadata",()=>{
  const links=reviewSourceLinks(first.lessons.find(l=>l.id==="ml-foundations-py-53"));
  assert.ok(links.some(l=>l.url==="https://www.hackerrank.com/challenges/exceptions/problem"));
  assert.equal(new Set(links.map(l=>l.url)).size,links.length);
  const source=reviewBank.find(i=>i.id==="r1-divmod");
  assert.ok(source.sourceExercise.url.endsWith("/python-mod-divmod/problem"));
});

test("Classical ML requires independent tasks, with worked examples excluded", () => {
  assert.equal(second.content_version, 8); // Production remains pinned to v8 until the content review is released.
  assert.equal(second.lessons.length, 42);
  assert.equal(second.lessons.reduce((sum, l) => sum + l.minutes, 0), 6000);
  const tasks = second.lessons.flatMap(l => l.tasks);
  const practices = tasks.filter(t => t.type === "practice");
  assert.equal(practices.length, 40);
  assert.equal(tasks.filter(t => t.type === "assessment").length, 3);
  assert.equal(new Set(tasks.map(t => t.id)).size, tasks.length);
  for (const task of practices) {
    const source = task.provenance;
    assert.ok(source?.label && source.scope, task.id);
    assert.ok(["exercise", "project"].includes(source.kind), task.id);
    assert.ok(!/^(Воспроизведи|Выполни авторскую лабораторную)/.test(task.text), task.id);
    assert.ok(!task.text.includes("Выполни ячейки автора"), task.id);
    if (source.kind === "exercise") {
      assert.equal(new URL(source.url).protocol, "https:", task.id);
      if (source.solution_url !== undefined) {
        assert.equal(new URL(source.solution_url).protocol, "https:", task.id);
      }
      assert.ok(task.text.includes(source.scope), task.id);
    }
  }
});

test("new skill-matched exercises do not duplicate review-bank sources", () => {
  const revised = [first, second]
    .flatMap(course => [...course.lessons, ...course.practice])
    .flatMap(lesson => lesson.tasks)
    .filter(task => task.id.endsWith("-original-v8"));
  assert.equal(revised.length, 10);
  const sourceKeys = new Set(
    reviewBank.filter(item => item.sourceExercise).map(item => {
      const { url, scope } = item.sourceExercise;
      return url + "#" + scope;
    }),
  );
  for (const task of revised) {
    const { url, scope } = task.provenance;
    assert.ok(!sourceKeys.has(url + "#" + scope), task.id);
  }
});


test("Stage 2 review uses only independent original questions, with retired IDs not reused", () => {
  const cards = reviewBank.filter(i => i.courseId === second.id);
  assert.ok(cards.every(i => i.sourceKind === "exercise"));
  const lessonExerciseUrls = new Set(second.lessons.flatMap(l => l.tasks).filter(t => t.provenance?.kind === "exercise").map(t => t.provenance.url));
  // Google ROC quiz belongs to v8's route; the draft v9 replaces that lesson practice with TU/e.
  const overlaps = cards.filter(i => lessonExerciseUrls.has(i.sourceExercise.url)).map(i => i.id);
  assert.deepEqual(overlaps.filter(id => id !== "r2-roc-google-v9"), []);
  for (const id of ["r2-env", "r2-curves", "r2-ols", "r2-metrics", "r2-tree", "r2-forest", "r2-poly", "r2-tuning", "r2-boost", "r2-c"]) assert.ok(!cards.some(i => i.id === id), id);
});
