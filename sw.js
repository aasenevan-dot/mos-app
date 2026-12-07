/* Mo's offline helper. Lets the app open on bad wifi or no signal.

   How it works. Every time the app loads with a good connection, the phone saves a copy.
   On the next open it asks the internet first. If the answer does not come back in a few
   seconds (bad wifi in the building), it shows the saved copy instead. So staff always get
   the newest version when the signal is fine and never a blank screen when it is not.

   Only same-site files are handled. The live floor sync (workers.dev) goes straight to the
   network untouched. Bump CACHE to throw away every saved copy. */
const CACHE = "mos-v2";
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

  /* Start the network fetch right away and keep the worker alive until the fresh copy is
     saved, even when the saved copy wins the race below. Without this the phone can stop
     the worker mid-download and the saved copy never updates on slow wifi. */
  const cacheP = caches.open(CACHE);
  const fresh = fetch(req);
  const stored = fresh.then(res => {
    if (!res || !res.ok) return null;
    const copy = res.clone();   /* clone now, before the page starts reading the body */
    return cacheP.then(c => c.put(key, copy));
  });
  e.waitUntil(stored.catch(() => {}));

  e.respondWith((async () => {
    const cache = await cacheP;
    const saved = await cache.match(key, { ignoreSearch: isPage });
    if (!saved) return fresh;
    /* Network first, but never wait longer than WAIT_MS when a saved copy exists. */
    const slow = new Promise(r => setTimeout(() => r(saved), WAIT_MS));
    return Promise.race([fresh.then(r => (r && r.ok) ? r : saved, () => saved), slow]);
  })());
});
