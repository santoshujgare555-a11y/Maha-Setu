const CACHE = "maha-setu-v3.2";
const SHELL = [
  "./",
  "./index.html",
  "./css/style.css?v=3.2",
  "./js/app.js?v=3.2",
  "./js/broker.js?v=3.2",
  "./js/sarathi.js?v=3.2",
  "./data/listings.json",
  "./manifest.webmanifest",
  "./assets/img/icon-192.png",
  "./assets/img/icon-512.png",
  "./assets/img/maharashtra-map.webp",
  "./assets/img/hero-art.webp",
  "./assets/img/sarathi-avatar.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;

  // Network-first for HTML, CSS, JS, and JSON so UI/ads updates appear immediately when online
  const p = url.pathname;
  if (p.endsWith("/") || p.endsWith(".html") || p.endsWith(".css") || p.endsWith(".js") || p.endsWith("listings.json")) {
    e.respondWith(
      fetch(e.request).then(res => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return res;
      }).catch(() => caches.match(e.request))
    );
    return;
  }

  // Stale-while-revalidate for images and media assets
  e.respondWith(
    caches.match(e.request).then(cached => {
      const fresh = fetch(e.request).then(res => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return res;
      }).catch(() => cached);
      return cached || fresh;
    })
  );
});
