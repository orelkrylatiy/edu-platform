import assert from "node:assert/strict";
import test from "node:test";
import { reviewSummary, completeReview, FIRST_REVIEW_DAYS, REVIEW_GAP_DAYS } from "./schedule.js";
import { reviewBank } from "./review-bank.js";
import first from "../../../content/courses/ml-foundations.json" with { type: "json" };
import second from "../../../content/courses/ml-classical.json" with { type: "json" };

const DAY = 86400000;
const now = Date.parse("2026-12-21T12:00:00Z");
const iso = (date) => new Date(date).toISOString();
const course = { id: "ml-foundations", stage_number: 1, lessons: [{ id: "lesson-1", tasks: [{ id: "task-a" }, { id: "task-b", optional: true }] }] };
const stage2 = { id: "ml-classical", stage_number: 2, lessons: [{id: "lesson-2", tasks: [{id:"task-c"}]}] };
const bank = [
  {id:"reinforce-v2-a", courseId:course.id, lessonId:"lesson-1", module:"Python"},
  {id:"reinforce-v2-b", courseId:course.id, lessonId:"lesson-1", module:"Python"},
  {id:"reinforce-v2-c", courseId:stage2.id, lessonId:"lesson-2", module:"ML"},
];
const oldDate = iso(now - 14 * DAY);
const bothComplete = { "task:task-a":true, "task-date:task-a":oldDate, "task:task-c":true, "task-date:task-c":oldDate };
const q = (records, time=now, courses=[course,stage2]) => reviewSummary(courses,records,bank,time);
const key = (id) => "settings:review:" + id;

test("first exercise becomes eligible exactly 14 days after required tasks are complete; optional tasks and catalog-only stages do not block/unlock it", () => {
  assert.equal(FIRST_REVIEW_DAYS, 14);
  assert.equal(q(bothComplete,now-1).session.length,0);
  assert.equal(q(bothComplete,now-1).nextDueAt,now);
  assert.equal(q(bothComplete).session[0].id,bank[0].id);
  assert.equal(q(bothComplete).session.length,1);
  assert.equal(q(bothComplete,now,[stage2]).session[0].id,bank[2].id);
  assert.equal(q(bothComplete,now,[{id:"ml-classical",lessons:42}]).session.length,0);
  assert.equal(q({ "task:task-a":true }).nextDueAt,null);
  assert.equal(q({ ...bothComplete, "task:task-a":false },now,[course]).session.length,0);
  assert.equal(q({},now,[course]).nextDueAt,null);
});

test("global 21-day cooldown and no repeats; skip consumes only that task, next stage preferred", () => {
  assert.equal(REVIEW_GAP_DAYS,21);
  const completed = { ...bothComplete, [key(bank[0].id)]:completeReview("completed",now) };
  assert.deepEqual(completed[key(bank[0].id)],{version:2,status:"completed",lastReviewedAt:iso(now)});
  assert.equal(q(completed).session.length,0);
  assert.equal(q(completed,now+20*DAY).session.length,0);
  assert.equal(q(completed).nextDueAt,now+21*DAY);
  const next=now+21*DAY;
  assert.equal(q(completed,next).session[0].id,bank[2].id);
  const skipped={...completed,[key(bank[2].id)]:completeReview("skipped",next)};
  assert.equal(q(skipped,next).session.length,0);
  assert.equal(q(skipped,next+21*DAY).session[0].id,bank[1].id);
  const all={...skipped,[key(bank[1].id)]:completeReview("completed",next+21*DAY)};
  assert.equal(q(all,now+1000*DAY).session.length,0);
  assert.equal(q(all,now+1000*DAY).nextDueAt,null);
  assert.throws(()=>completeReview("again",now));
});

test("missing weeks never create a backlog or same-day catch-up; reload and legacy migration keep spacing", () => {
  const legacy={...bothComplete,[key("r1-old")]:{version:1,lastReviewedAt:iso(now-2*DAY),lastRating:"again",nextDueAt:iso(now-1*DAY)}};
  assert.equal(q(legacy).session.length,0);
  assert.equal(q(legacy).nextDueAt,now+19*DAY);
  const delayed=now+120*DAY;
  const active=q(legacy,delayed).session[0];
  assert.equal(q(legacy,delayed).session.length,1);
  assert.equal(q(JSON.parse(JSON.stringify(legacy)),delayed).session[0].id,active.id);
  const done={...legacy,[key(active.id)]:completeReview("completed",delayed)};
  assert.equal(q(done,delayed).nextDueAt,delayed+21*DAY);
  assert.equal(q(done,delayed+21*DAY).session.length,1);
  assert.notEqual(q(done,delayed+21*DAY).session[0].id,active.id);
  // A retired rating never acts as proof of new content completion.
  assert.equal(q(legacy,delayed).session[0].id,bank[0].id);
});

test("entire original exercise bank is unique, self-contained, correctly anchored, and has no course task copies or answers", () => {
  const manifests=[first,second];
  const ids=new Set(),titles=new Set(),prompts=new Set(),linked=new Set();
  const courseTasks=manifests.flatMap(c=>[...c.lessons,...c.practice]).flatMap(l=>l.tasks);
  const normalized=(s)=>s.trim().replace(/\s+/g," ").toLowerCase();
  const texts=new Set(courseTasks.map(t=>normalized(t.text)));
  for(const item of reviewBank) {
    const lesson=manifests.find(c=>c.id===item.courseId)?.lessons.find(l=>l.id===item.lessonId);
    assert.ok(lesson,item.lessonId);
    assert.equal(item.module,lesson.module);
    assert.ok(item.id.startsWith("reinforce-v2-")&&!ids.has(item.id),item.id);
    assert.ok(item.title&&!titles.has(item.title),item.title);
    assert.ok(item.prompt.length>70&&!prompts.has(item.prompt),item.id);
    assert.ok(item.minutes>=3&&item.minutes<=8,item.id);
    assert.ok(!texts.has(normalized(item.prompt)),item.id);
    assert.ok(!/https?:\/\//.test(item.prompt),item.id);
    assert.deepEqual(Object.keys(item).sort(),["courseId","id","lessonId","minutes","module","prompt","title"].sort());
    ids.add(item.id);titles.add(item.title);prompts.add(item.prompt);linked.add(item.lessonId);
  }
  assert.equal(reviewBank.length,88);
  assert.equal(reviewBank.filter(i=>i.courseId===first.id).length,45);
  assert.equal(reviewBank.filter(i=>i.courseId===second.id).length,43);
  assert.ok(first.lessons.every(l=>linked.has(l.id)));
  // Stage 2's formal project reviews are not repeated as reinforcement activities.
  assert.deepEqual(second.lessons.filter(l=>!linked.has(l.id)).map(l=>l.id),[
    "ml-classical-4-6","ml-classical-7-5","ml-classical-9-6"
  ]);
  assert.ok(second.lessons.filter(l=>linked.has(l.id)).every(l=>reviewBank.some(i=>i.lessonId===l.id)));
});

test("Classical ML requires independent tasks, with worked examples excluded", () => {
  assert.equal(second.content_version, 9);
  assert.equal(second.lessons.length, 42);
  assert.equal(second.lessons.reduce((sum, l) => sum + l.minutes, 0), 6000);
  const tasks = second.lessons.flatMap(l => l.tasks);
  const practices = tasks.filter(t => t.type === "practice");
  assert.equal(practices.length, 43);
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


test("later eligible lessons do not displace a slot that is already open", () => {
  const prior = now - 60 * DAY;
  const records = {
    ...bothComplete,
    "task-date:task-c":iso(now-13*DAY),
    [key("reinforce-v2-a")]:completeReview("completed",prior),
  };
  assert.equal(q(records).session[0].id,bank[1].id);
  assert.equal(q(records,now+2*DAY).session[0].id,bank[1].id);
});

test("only the oldest eligible slot is shown; unchecking its owning lesson invalidates it", () => {
  const records={...bothComplete,"task-date:task-c":iso(now-15*DAY)};
  assert.equal(q(records).session[0].id,bank[2].id);
  assert.equal(q({...records,"task:task-c":false}).session[0].id,bank[0].id);
});
