import test from "node:test";
import assert from "node:assert/strict";
import { emptySnapshot } from "./indexed-db.js";
import { acceptServerRows, acknowledge, displayRecords, resolveConflict, stageChange } from "./state-sync.js";

const note = (value, revision = 1) => ({ kind:"note",id:"lesson",value,revision });
const change = (value, mutation = "one") => ({ kind:"note",id:"lesson",value,mutation });

test("pull preserves queued local data and original revision", () => {
  const snapshot = emptySnapshot();
  acceptServerRows(snapshot,[note("old")]);
  stageChange(snapshot,change("local"));
  acceptServerRows(snapshot,[note("remote",2)]);
  assert.equal(displayRecords(snapshot)["note:lesson"],"local");
  assert.equal(snapshot.pending["note:lesson"].baseRevision,1);
});

test("acknowledging a prior edit cannot remove a newer queued edit", () => {
  const snapshot = emptySnapshot();
  acceptServerRows(snapshot,[note("old")]);
  stageChange(snapshot,change("first"));
  const sent = {...snapshot.pending["note:lesson"]};
  stageChange(snapshot,change("second","two"));
  acknowledge(snapshot,sent,{revision:2});
  assert.equal(snapshot.pending["note:lesson"].baseRevision,2);
  assert.equal(displayRecords(snapshot)["note:lesson"],"second");
  acknowledge(snapshot,{...snapshot.pending["note:lesson"]},{revision:3});
  assert.equal(Object.keys(snapshot.pending).length,0);
  assert.equal(displayRecords(snapshot)["note:lesson"],"second");
});

test("recovered draft with stale base detects conflict and preserves both versions", () => {
  const snapshot = emptySnapshot();
  acceptServerRows(snapshot,[note("remote",2)]);
  stageChange(snapshot,change("local"),"old");
  assert.equal(snapshot.conflicts["note:lesson"].remote.value,"remote");
  assert.equal(displayRecords(snapshot)["note:lesson"],"local");
  resolveConflict(snapshot,"note:lesson",false);
  assert.equal(displayRecords(snapshot)["note:lesson"],"remote");
  stageChange(snapshot,change("local"),"old");
  resolveConflict(snapshot,"note:lesson",true);
  assert.equal(snapshot.pending["note:lesson"].baseRevision,2);
  assert.equal(Object.keys(snapshot.conflicts).length,0);
});

test("pending unchecked task hides its old completion date", () => {
  const snapshot = emptySnapshot();
  acceptServerRows(snapshot,[{kind:"task",id:"t",value:true,revision:1,completed_at:"2026-12-13T00:00:00Z"}]);
  stageChange(snapshot,{kind:"task",id:"t",value:false,mutation:"one"});
  assert.equal(displayRecords(snapshot)["task:t"],false);
  assert.equal(displayRecords(snapshot)["task-date:t"],undefined);
});
