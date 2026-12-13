import test from "node:test";
import assert from "node:assert/strict";
import { offlineSession, isUnavailable } from "./offline.js";
const now=Date.now();
const ticket={user:{id:1,username:"learner"},enrollments:["course"],until:now+60000};
test("local ticket expires and cannot exceed seven days",()=>{
  assert.equal(offlineSession(ticket,now).offline,true);
  assert.equal(offlineSession(ticket,now+60000),null);
  assert.equal(offlineSession({...ticket,until:now+8*86400000},now),null);
  assert.equal(offlineSession(null,now),null);
});
test("explicit authentication refusal is not an offline fallback",()=>{
  assert.equal(isUnavailable({status:401}),false);
  assert.equal(isUnavailable({status:403}),false);
  assert.equal(isUnavailable(new TypeError("network")),true);
  assert.equal(isUnavailable({status:503}),true);
});
