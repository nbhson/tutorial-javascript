// Trong main thread (page script)
if ("serviceWorker" in navigator) {
  navigator.serviceWorker
    .register("/service_worker.js", { scope: "/" })
    .then((reg) => console.log("SW registered", reg.scope))
    .catch((err) => console.error("SW registration failed", err));
}
