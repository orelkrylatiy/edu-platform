import assert from "node:assert/strict";
import test from "node:test";
import { api, migrateLegacyLocal, readLocal, readRoute, routeHref } from "./runtime.js";

function memoryStorage(initial = {}) {
  const values = new Map(Object.entries(initial));
  return {
    get length() { return values.size; },
    key(index) { return [...values.keys()][index] ?? null; },
    getItem(key) { return values.has(key) ? values.get(key) : null; },
    setItem(key, value) { values.set(key, String(value)); },
    removeItem(key) { values.delete(key); },
  };
}

test("route parser decodes path segments and rejects unknown pages", () => {
  assert.deepEqual(readRoute("#/frontend/lesson/intro%20task/task-1"), { course:"frontend", page:"lesson", item:"intro task", task:"task-1" });
  assert.deepEqual(readRoute("#/frontend/not-a-page/lesson"), { course:"frontend", page:null, item:"lesson", task:undefined });
  assert.deepEqual(readRoute("/catalog"), {});
});

test("route links encode each segment and omit empty parts", () => {
  assert.equal(routeHref("front end", "lesson", "intro/task"), "#/front%20end/lesson/intro%2Ftask");
  assert.equal(routeHref("", "home"), "#/home");
});

test("local storage reads JSON and safely falls back on invalid data", () => {
  const storage = memoryStorage({ good:'{"value":2}', broken:"{" });
  assert.deepEqual(readLocal("good", null, storage), { value:2 });
  assert.equal(readLocal("missing", "fallback", storage), "fallback");
  assert.equal(readLocal("broken", "fallback", storage), "fallback");
  assert.equal(readLocal("blocked", "safe", { getItem() { throw new Error("blocked"); } }), "safe");
});

test("legacy owner preferences and drafts migrate into account scope", () => {
  const storage = memoryStorage({ theme:'"dark"', lang:'"ru"', "draft:lesson-1":'"unfinished"', "account:7:theme":'"light"' });
  migrateLegacyLocal({ id:7, is_owner:true }, storage);
  assert.equal(storage.getItem("account:7:theme"), '"light"');
  assert.equal(storage.getItem("account:7:lang"), '"ru"');
  assert.equal(storage.getItem("account:7:draft:lesson-1"), '"unfinished"');
  assert.equal(storage.getItem("theme"), null);
  assert.equal(storage.getItem("draft:lesson-1"), null);
  assert.equal(storage.getItem("account:7:legacy-imported"), "1");
});

test("legacy migration leaves member account data untouched", () => {
  const storage = memoryStorage({ theme:'"dark"' });
  migrateLegacyLocal({ id:8, is_owner:false }, storage);
  assert.equal(storage.getItem("theme"), '"dark"');
  assert.equal(storage.getItem("account:8:legacy-imported"), null);
});

test("API wrapper sends workspace headers and parses successful responses", async () => {
  const originalFetch = globalThis.fetch;
  let request;
  globalThis.fetch = async (url, options) => { request={url,options}; return {ok:true,json:async()=>({courses:3})}; };
  try {
    assert.deepEqual(await api("catalog", {headers:{"X-Trace":"test"}}), {courses:3});
    assert.equal(request.url, "/api/catalog");
    assert.equal(request.options.credentials, "same-origin");
    assert.equal(request.options.headers["X-Workspace"], "1");
    assert.equal(request.options.headers["X-Trace"], "test");
  } finally { globalThis.fetch=originalFetch; }
});

test("API wrapper signals expired authenticated sessions", async () => {
  const originalFetch=globalThis.fetch, originalWindow=globalThis.window, events=[];
  globalThis.window={dispatchEvent:event=>events.push(event.type)};
  globalThis.fetch=async()=>({ok:false,status:401,json:async()=>({detail:"Session expired"})});
  try {
    await assert.rejects(api("state"), error=>error.status===401&&error.message==="Session expired");
    assert.deepEqual(events, ["workspace:session-expired"]);
  } finally {
    globalThis.fetch=originalFetch;
    if(originalWindow===undefined)delete globalThis.window;else globalThis.window=originalWindow;
  }
});
