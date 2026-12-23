// service-worker.js — cache chiến lược lập trình được
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open('v1-static').then((cache) => {
      return cache.addAll([
        '/app.js',
        '/styles.css',
        '/logo.png'
      ]);
    })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      // Cache-first: dùng cache nếu có, còn không thì fetch từ network
      return cachedResponse || fetch(event.request);
    })
  );
});
