// index.html
if ("serviceWorker" in navigator) {
  navigator.serviceWorker
    .register("/service_worker.js")
    .then((reg) => console.log("SW registered", reg.scope))
    .catch((err) => console.error("SW failed", err));
} else {
  console.log("Service Worker not supported");
}
