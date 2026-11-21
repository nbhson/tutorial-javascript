// service_worker.js
document.getElementById("app"); // ❌ ReferenceError — no DOM in SW
self.clients.matchAll(); // ✅ correct API
