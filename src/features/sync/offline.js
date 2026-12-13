import { openAccountStorage } from "./indexed-db.js";

export const OFFLINE_KEY = "workspace:offline-session-v1";
export const SIGNOUT_KEY = "workspace:pending-signout-v1";
export const accountKey = user => "account:" + user.id + ":" + user.username;

function read(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
}
export function localTicket() { return read(OFFLINE_KEY); }
export function pendingSignout() { return read(SIGNOUT_KEY); }
export function offlineSession(ticket, now = Date.now()) {
  if (!ticket?.user || !Number.isInteger(ticket.user.id) || typeof ticket.user.username !== "string" ||
      !Number.isFinite(ticket.until) || ticket.until <= now || ticket.until > now + 7 * 86400000 + 60000 ||
      !Array.isArray(ticket.enrollments)) return null;
  return { user: ticket.user, enrollments: ticket.enrollments, offlineUntil: ticket.until, offline: true };
}
export function clearTicket() { try { localStorage.removeItem(OFFLINE_KEY); } catch { /* No persistent storage. */ } }
export function rememberSession(payload) {
  const until = Number(payload.offline_until) * 1000;
  if (!payload.user || !Number.isFinite(until) || until <= Date.now()) { clearTicket(); return null; }
  const ticket = { user: payload.user, enrollments: payload.enrollments, until };
  try { localStorage.setItem(OFFLINE_KEY, JSON.stringify(ticket)); } catch { return null; }
  return ticket;
}
export function beginSignout(user) {
  // Persist the logout intent before removing the local session. Do not silently
  // re-open an HttpOnly cookie session when the user explicitly signed out offline.
  localStorage.setItem(SIGNOUT_KEY, JSON.stringify({ id: user.id }));
  clearTicket();
}
export async function finishSignout(api) {
  const pending = pendingSignout();
  if (!pending) return;
  try {
    await api("auth/logout", { method:"POST", headers:{"X-Workspace-Account":String(pending.id)} });
  } catch (error) {
    if (error.status !== 401) throw error;
  }
  localStorage.removeItem(SIGNOUT_KEY);
}
export function isUnavailable(error) {
  return error?.status === undefined || [502, 503, 504].includes(error.status);
}
export async function cachedWorkspace(user) {
  const storage = openAccountStorage(accountKey(user));
  try {
    const snapshot = await storage.read();
    return snapshot.initialized && Array.isArray(snapshot.workspace?.courses) ? snapshot.workspace : null;
  } finally { storage.close(); }
}
export async function cacheWorkspace(user, courses, enrollments) {
  const storage = openAccountStorage(accountKey(user));
  try {
    await storage.update(snapshot => {
      snapshot.workspace = { courses: courses.filter(course => enrollments.includes(course.id)), enrollments };
    });
  } finally { storage.close(); }
}
export function registerOfflineShell() {
  if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return;
  void navigator.serviceWorker.register(import.meta.env.BASE_URL + "sw.js").catch(() => {});
}
