/* Mo's offline helper. Lets the app open on bad wifi or no signal.

   How it works. Every time the app loads with a good connection, the phone saves a copy.
   On the next open it asks the internet first. If the answer does not come back in a few
   seconds (bad wifi in the building), it shows the saved copy instead. So staff always get
   the newest version when the signal is fine and never a blank screen when it is not.

   Only same-site files are handled. The live floor sync (workers.dev) goes straight to the
   network untouched. Bump CACHE to throw away every saved copy. */
const CACHE = "mos-v1";
const CORE = ["./", "./index.html", "./manifest.webmanifest",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png"];
const WAIT_MS = 4000;

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const isPage = req.mode === "navigate";
  const key = isPage ? "./index.html" : req;

  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const saved = await cache.match(key, { ignoreSearch: isPage });
    const fresh = fetch(req).then(res => {
      if (res && res.ok) cache.put(key, res.clone());
      return res;
    });
    if (!saved) return fresh;
    /* Network first, but never wait longer than WAIT_MS when a saved copy exists. */
    const slow = new Promise(r => setTimeout(() => r(saved), WAIT_MS));
    fresh.catch(() => {});
    return Promise.race([fresh.then(r => (r && r.ok) ? r : saved, () => saved), slow]);
  })());
});
