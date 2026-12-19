var cacheName = "rhythm-tap-v2";

var filesToCache = ["./", "./index.html", "./manifest.json"];

/* Install - force immediate takeover */
self.addEventListener("install", function (e) {
  self.skipWaiting();
  e.waitUntil(
    caches.open(cacheName).then(function (cache) {
      return cache.addAll(filesToCache);
    }),
  );
});

/* Activate - clear old caches */
self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keyList) {
      return Promise.all(
        keyList.map(function (key) {
          if (key !== cacheName) {
            return caches.delete(key);
          }
        }),
      );
    }),
  );
  return self.clients.claim();
});

/* Fetch - Network First for HTML, Cache First for others */
self.addEventListener("fetch", function (e) {
  e.respondWith(
    fetch(e.request).catch(function () {
      return caches.match(e.request);
    }),
  );
});
