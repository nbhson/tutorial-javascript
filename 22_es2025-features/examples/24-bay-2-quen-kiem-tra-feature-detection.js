// ✅ Feature-detect trước khi dùng
if (typeof Iterator !== 'undefined' && Iterator.prototype.map) {
  // dùng iterator helpers
} else {
  // fallback: array methods hoặc polyfill core-js
}
