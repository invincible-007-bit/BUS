// Online: always fetch the newest files. Offline or slow (3 s): use the saved copy.
const CACHE = "bsd-shuttle";
const FILES = ["./", "manifest.json", "outfit.woff2", "icon-192.png", "icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(f => new Request(f, {cache: "reload"}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || !r.url.startsWith(self.registration.scope)) return;
  const key = r.mode === "navigate" ? "./" : r;
  const net = fetch(r.url, {cache: "no-cache"}).then(async res => {
    if (res.ok) await (await caches.open(CACHE)).put(key, res.clone());
    return res;
  });
  e.waitUntil(net.catch(() => {}));
  e.respondWith((async () => {
    const saved = await caches.match(key);
    if (!saved) return net;
    const slow = new Promise(ok => setTimeout(ok, 3000, saved.clone()));
    return Promise.race([net.then(x => x.ok ? x : saved).catch(() => saved), slow]);
  })());
});
