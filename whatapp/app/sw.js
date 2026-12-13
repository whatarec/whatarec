/* Whatarec Studio service worker: makes the web build usable offline after the first load.
   Strategy: stale-while-revalidate for same-origin GET requests; navigation falls back to the cached shell. */
const CACHE = "whatarec-shell-v1";
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(["./", "./index.html", "./manifest.webmanifest"])).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(request, { ignoreSearch: true });
    const network = fetch(request).then(response => {
      if (response && response.ok) cache.put(request, response.clone());
      return response;
    }).catch(() => null);
    if (cached) { event.waitUntil(network); return cached; }
    const response = await network;
    if (response) return response;
    if (request.mode === "navigate") return (await cache.match("./index.html")) || (await cache.match("./")) || Response.error();
    return Response.error();
  })());
});
