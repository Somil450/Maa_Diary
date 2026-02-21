const CACHE_NAME = "maa-diary-v2";

const FILES_TO_CACHE = [
  "/",
  "/index4.html",
  "/home.html",
  "/workers.html",
  "/worker.html",
  "/history.html",
  "/monthly.html",
  "/notes.html",

  "/css/style.css",

  "/js/storage.js",
  "/js/home.js",
  "/js/workers.js",
  "/js/worker.js",
  "/js/history.js",
  "/js/monthly.js",
  "/js/notes.js",

  "/icons/icon-192.png",
  "/icons/icon-512.png"
];

/* ---------- INSTALL ---------- */
self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(FILES_TO_CACHE);
    })
  );
  self.skipWaiting();
});

/* ---------- ACTIVATE (🔥 VERY IMPORTANT) ---------- */
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.map(key => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      )
    )
  );
  self.clients.claim();
});

/* ---------- FETCH ---------- */
self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(cached => {
      if (cached) return cached;

      return fetch(e.request)
        .then(res => {
          return caches.open(CACHE_NAME).then(cache => {
            cache.put(e.request, res.clone());
            return res;
          });
        })
        .catch(() => {
          // Optional: offline fallback
          if (e.request.mode === "navigate") {
            return caches.match("/index4.html");
          }
        });
    })
  );
});
