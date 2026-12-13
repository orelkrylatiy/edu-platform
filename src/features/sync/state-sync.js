import { emptySnapshot, openAccountStorage } from "./indexed-db.js";
export const recordKey = (kind, id) => kind + ":" + id;
const equal = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const textKinds = new Set(["note", "answer", "skill_note"]);
export function displayRecords(snapshot) {
  const values = {};
  for (const [key, row] of Object.entries(snapshot.rows)) {
    values[key] = row.value;
    if (row.kind === "task" && row.completed_at) values["task-date:" + row.id] = row.completed_at;
  }
  for (const [key, change] of Object.entries(snapshot.pending)) {
    values[key] = change.value;
    if (change.kind === "task" && change.value !== true) delete values["task-date:" + change.id];
    // Do not fabricate dates for tasks that have not yet reached the server.
  }
  return values;
}

export function acceptServerRows(snapshot, rows) {
  snapshot.rows = Object.fromEntries(rows.map(row => [recordKey(row.kind, row.id), row]));
  snapshot.initialized = true;
  snapshot.lastSync = new Date().toISOString();
  // Refresh conflict previews without changing pending local data.
  for (const key of Object.keys(snapshot.conflicts)) {
    if (snapshot.conflicts[key].type === "conflict") {
      snapshot.conflicts[key].remote = snapshot.rows[key] || { revision: 0, value: null };
    }
  }
}

export function stageChange(snapshot, change, baseValue) {
  const key = recordKey(change.kind, change.id);
  const old = snapshot.pending[key];
  const row = snapshot.rows[key];
  const baseRevision = old?.baseRevision ?? row?.revision ?? (row ? 1 : 0);
  snapshot.pending[key] = { ...change, baseRevision };
  if (!old && baseValue !== undefined && !equal(baseValue, row?.value ?? (textKinds.has(change.kind) ? "" : undefined))) {
    snapshot.conflicts[key] = { type: "conflict", remote: row || { revision: 0, value: null } };
  }
  // An edited rejected value may now be valid. Version conflicts still need a decision.
  if (snapshot.conflicts[key]?.type === "rejected") delete snapshot.conflicts[key];
}

export function acknowledge(snapshot, change, response) {
  const key = recordKey(change.kind, change.id);
  const revision = response.revision ?? change.baseRevision + 1;
  if ((snapshot.rows[key]?.revision ?? 0) <= revision) {
    snapshot.rows[key] = { kind: change.kind, id: change.id, value: change.value, revision,
      ...(response.completed_at ? { completed_at: response.completed_at } : {}) };
  }
  const latest = snapshot.pending[key];
  if (latest?.mutation === change.mutation) {
    delete snapshot.pending[key];
    delete snapshot.conflicts[key];
  } else if (latest && latest.baseRevision === change.baseRevision && !snapshot.conflicts[key]) {
    // A newer edit was made while the old request was in flight.
    latest.baseRevision = revision;
  }
  snapshot.lastSync = new Date().toISOString();
}

export function resolveConflict(snapshot, key, keepLocal) {
  const pending = snapshot.pending[key];
  const conflict = snapshot.conflicts[key];
  if (!pending || !conflict) return;
  if (keepLocal) {
    pending.baseRevision = snapshot.rows[key]?.revision ?? 0;
    pending.mutation = crypto.randomUUID();
  } else {
    delete snapshot.pending[key];
  }
  delete snapshot.conflicts[key];
}

// Only authenticated Workspace instances create a controller. Never upload
// cached server rows; only explicit, durable user mutations enter the outbox.
export function createStateSync({ account, api, onChange, onStatus }) {
  const storage = openAccountStorage(account);
  let stopped = false;
  let active = null;
  let memory = emptySnapshot();
  let durable = true;
  const abort = new AbortController();
  const publish = (snapshot, state = "idle") => {
    if (stopped) return;
    onChange(displayRecords(snapshot));
    onStatus({ state, durable, pending: Object.keys(snapshot.pending).length,
      conflicts: Object.entries(snapshot.conflicts).map(([key, conflict]) => ({ key, ...conflict, local: snapshot.pending[key]?.value })),
      lastSync: snapshot.lastSync });
  };
  async function read() {
    return durable ? storage.read() : memory;
  }
  async function update(change, state = "idle") {
    const snapshot = durable ? await storage.update(change) : (change(memory), memory);
    publish(snapshot, state);
    return snapshot;
  }
  const request = (path, options = {}) => api(path, { ...options, signal: AbortSignal.any([abort.signal, AbortSignal.timeout(10000)]) });
  async function network(pull) {
    if (stopped) return;
    if (!navigator.onLine) { publish(await read(), "offline"); return; }
    try {
      if (pull) {
        const rows = await request("state");
        if (stopped) return;
        await update(snapshot => acceptServerRows(snapshot, rows), "syncing");
      }
      while (!stopped) {
        const snapshot = await read();
        const change = Object.entries(snapshot.pending).find(([key]) => !snapshot.conflicts[key])?.[1];
        if (!change) break;
        const key = recordKey(change.kind, change.id);
        try {
          const result = await request("state/" + change.kind + "/" + encodeURIComponent(change.id), {
            method: "PUT", body: JSON.stringify({ value: change.value, expected_revision: change.baseRevision })
          });
          if (stopped) return;
          await update(current => acknowledge(current, change, result), "syncing");
        } catch (error) {
          if (stopped) return;
          if (error.status === 409 && error.detail?.code === "revision_conflict") {
            const remote = error.detail.record;
            await update(current => {
              if (remote.revision > 0) current.rows[key] = remote;
              else delete current.rows[key];
              if (current.pending[key]) current.conflicts[key] = { type: "conflict", remote };
            }, "syncing");
            continue;
          }
          if ([400, 403, 404, 413, 422].includes(error.status)) {
            await update(current => {
              if (current.pending[key]?.mutation === change.mutation) current.conflicts[key] = { type: "rejected", message: error.message };
            }, "syncing");
            continue;
          }
          throw error;
        }
      }
      publish(await read(), "idle");
    } catch (error) {
      if (!stopped) publish(await read(), error.status === 401 ? "auth" : "offline");
      throw error;
    }
  }
  function sync(pull = true) {
    if (stopped) return Promise.resolve();
    if (active) return active;
    const run = () => network(pull);
    active = (navigator.locks ? navigator.locks.request("learning-sync:" + account, run) : run())
      .finally(() => { active = null; });
    return active;
  }
  async function init({ localOnly = false } = {}) {
    try { await read(); }
    catch {
      // Private browsing or quota restrictions: online-only, never promise offline durability.
      durable = false;
      storage.close();
    }
    if (localOnly) {
      const snapshot = await read();
      if (!durable || !snapshot.initialized) throw new Error("Offline state unavailable");
      publish(snapshot,"offline");
      return;
    }
    let connected = navigator.onLine;
    try { await sync(true); }
    catch (error) {
      connected = false;
      if (!(await read()).initialized || error.status === 401) throw error;
    }
    const snapshot = await read();
    if (!snapshot.initialized) throw new Error("Unable to load account state");
    publish(snapshot, connected ? "idle" : "offline");
  }
  async function save(kind, id, value, baseValue) {
    if (stopped) return false;
    const change = { kind, id, value, mutation: crypto.randomUUID() };
    if (!durable) {
      // Without IndexedDB, retain the previous online-only semantics.
      const current = await read();
      const key = recordKey(kind, id);
      change.baseRevision = current.rows[key]?.revision ?? 0;
      const response = await request("state/" + kind + "/" + encodeURIComponent(id), {
        method: "PUT", body: JSON.stringify({ value, expected_revision: change.baseRevision })
      });
      await update(snapshot => acknowledge(snapshot, change, response));
      return true;
    }
    await update(snapshot => stageChange(snapshot, change, baseValue), "pending");
    // A failed network request must not roll back a successfully persisted local edit.
    if (navigator.onLine) {
      try { await sync(false); } catch { /* The outbox survives. */ }
    }
    return true;
  }
  async function remember(kind, id, value) {
    if (stopped) return;
    // Chats and AI insights are server-owned, never placed into the write queue.
    await update(snapshot => {
      const key = recordKey(kind, id);
      snapshot.rows[key] = { kind, id, value, revision: snapshot.rows[key]?.revision ?? 1 };
    });
  }
  async function resolve(key, keepLocal) {
    await update(snapshot => resolveConflict(snapshot, key, keepLocal));
    try { await sync(false); } catch { /* Retry on reconnect. */ }
  }
  return { init, save, sync, remember, resolve, close() { stopped = true; abort.abort(); storage.close(); } };
}
