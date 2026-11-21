// main.js
if ("serviceWorker" in navigator && "SyncManager" in window) {
  navigator.serviceWorker.ready.then((reg) => {
    reg.sync.register("sync-posts");
  });
}

// service_worker.js
self.addEventListener("sync", (event) => {
  if (event.tag === "sync-posts") {
    event.waitUntil(syncPosts());
  }
});

async function syncPosts() {
  const pending = await getPendingPosts();
  for (const post of pending) {
    await fetch("/api/posts", {
      method: "POST",
      body: JSON.stringify(post)
    });
  }
}
