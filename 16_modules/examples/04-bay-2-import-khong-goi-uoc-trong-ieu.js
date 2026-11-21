if (condition) {
  import('./heavy-module.js'); // ❌ SyntaxError — import phải ở top-level
}
// Fix: dùng dynamic import()
if (condition) {
  import('./heavy-module.js').then(mod => mod.default()); // ✅
}
