// Local development:
navigator.serviceWorker.register("/sw.js"); // ✅ localhost OK

// Production:
navigator.serviceWorker.register("https://example.com/sw.js"); // ✅ HTTPS required
// http://example.com/sw.js // ❌ fails
