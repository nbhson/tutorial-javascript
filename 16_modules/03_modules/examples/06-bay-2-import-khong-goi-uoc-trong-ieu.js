if (condition) {
  import('./mod.js'); // ❌ SyntaxError
}
// Fix: dùng dynamic import()
if (condition) {
  import('./mod.js').then(mod => mod.default());
}
