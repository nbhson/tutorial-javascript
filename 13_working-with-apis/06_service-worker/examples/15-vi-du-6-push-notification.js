// service_worker.js
self.addEventListener("push", (event) => {
  const data = event.data ? event.data.json() : {};
  event.waitUntil(
    self.registration.showNotification(data.title || "New update", {
      body: data.body || "Check it out!",
      icon: "/icon.png",
      badge: "/badge.png"
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients.openWindow("https://example.com")
  );
});
