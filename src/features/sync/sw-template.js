/* global self, caches, __ASSET_LIST__ */
/* Generated build substitutes exact app asset paths and a content hash.
 * Never cache API responses, credentials or arbitrary fetched documents here. */
const CACHE = "__CACHE_NAME__";
const PREFIX = "__CACHE_PREFIX__";
const ASSETS = __ASSET_LIST__;
const ROOT = new URL(self.registration.scope);
const allowed = new Set(ASSETS.map(path => new URL(path, ROOT).href));
const shell = new URL("index.html", ROOT).href;
self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll([...allowed].map(url => new Request(url, { credentials: "omit", cache: "reload" })));
  })());
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(PREFIX) && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== ROOT.origin || !url.pathname.startsWith(ROOT.pathname)) return;
  const relative = url.pathname.slice(ROOT.pathname.length);
  if (relative === "api" || relative.startsWith("api/") || relative === "health") return;
  if (request.mode === "navigate" && (relative === "" || relative === "index.html")) {
    // Serve the matching installed shell, not a new index referencing missing chunks.
    event.respondWith(caches.open(CACHE).then(async cache => (await cache.match(shell)) || fetch(request)));
  } else if (allowed.has(url.href)) {
    event.respondWith(caches.open(CACHE).then(async cache => (await cache.match(url.href)) || fetch(request)));
  }
});
