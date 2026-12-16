// Browser routing, storage, and API primitives shared across the workspace.
const routePages = new Set([
  "home",
  "lesson",
  "practice",
  "knowledge",
  "calendar",
  "statistics",
  "focus",
  "artifacts",
  "review",
  "catalog",
]);
export function readRoute(hash = globalThis.window?.location?.hash || "") {
  if (!hash.startsWith("#/")) return {};
  const [course, page, item, task] = hash
    .slice(2)
    .split("/")
    .map((part) => {
      try {
        return decodeURIComponent(part);
      } catch {
        return "";
      }
    });
  return { course, page: routePages.has(page) ? page : null, item, task };
}
export const routeHref = (course, page, item, task) =>
  "#/" +
  [course, page, item, task].filter(Boolean).map(encodeURIComponent).join("/");

export function timerSound(audio, ending = false) {
  try {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return;
    if (!audio.current || audio.current.state === "closed")
      audio.current = new Context();
    const ctx = audio.current;
    const play = () => {
      if (ctx.state !== "running") return;
      const tones = ending ? [523.25, 659.25, 783.99] : [659.25, 880];
      tones.forEach((frequency, index) => {
        const oscillator = ctx.createOscillator(),
          gain = ctx.createGain();
        const start = ctx.currentTime + 0.02 + index * 0.18;
        oscillator.type = "sine";
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(0.18, start + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.24);
        oscillator.connect(gain);
        gain.connect(ctx.destination);
        oscillator.onended = () => {
          oscillator.disconnect();
          gain.disconnect();
        };
        oscillator.start(start);
        oscillator.stop(start + 0.25);
      });
    };
    if (ctx.state === "running") play();
    else
      void ctx
        .resume()
        .then(play)
        .catch(() => {});
  } catch {
    /* Audio availability must not affect focus sessions. */
  }
}
export const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
export const panelWidth = (value, fallback, min, max) =>
  Number.isFinite(value) ? clamp(value, min, max) : fallback;

export const readLocal = (key, fallback, storage) => {
  try {
    const source = storage ?? globalThis.localStorage;
    return JSON.parse(source.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};
export async function api(path, options = {}) {
  const response = await fetch((import.meta.env?.BASE_URL || "/") + "api/" + path, {
    credentials: "same-origin",
    ...(!options.method || path === "auth/logout" ? { signal: AbortSignal.timeout(12000) } : {}),
    ...options,
    headers: {
      "Content-Type": "application/json",
      "X-Workspace": "1",
      ...options.headers,
    },
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    if (
      response.status === 401 &&
      !["auth/login", "auth/register"].includes(path)
    )
      globalThis.window?.dispatchEvent(new Event("workspace:session-expired"));
    const error = new Error(typeof body.detail === "string" ? body.detail : "HTTP " + response.status);
    error.status = response.status;
    error.detail = body.detail;
    throw error;
  }
  return response.json();
}

export function migrateLegacyLocal(user, storage = globalThis.localStorage) {
  if (!user.is_owner) return;
  const prefix = "account:" + user.id + ":";
  if (storage.getItem(prefix + "legacy-imported")) return;
  const previousKeys = ["theme", "lang", "course", "lesson", "provider", "timer-v1"];
  const draftKeys = Array.from({ length: storage.length }, (_, index) => storage.key(index))
    .filter((key) => key?.startsWith("draft:"));
  previousKeys.push(...draftKeys);
  previousKeys.forEach((key) => {
    const legacy = storage.getItem(key);
    if (legacy === null) return;
    if (storage.getItem(prefix + key) === null) storage.setItem(prefix + key, legacy);
    // Delete the origin-global draft only after the owner-scoped copy is safe.
    if (storage.getItem(prefix + key) !== null) storage.removeItem(key);
  });
  storage.setItem(prefix + "legacy-imported", "1");
}
