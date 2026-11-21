// ❌ LEAK: Map giữ strong reference tới DOM node
const cache = new Map();
function attach(el) {
  cache.set(el, { lastClick: Date.now() });
}
document.querySelectorAll(".btn").forEach(attach);
// User điều hướng SPA: các node bị remove khỏi DOM,
// NHƯNG Map vẫn giữ reference → GC không thể thu hồi → memory tăng mãi.

// ✅ WeakMap: node bị remove + không còn biến nào tham chiếu → entry tự biến mất
const cache2 = new WeakMap();
function attach2(el) {
  cache2.set(el, { lastClick: Date.now() });
}
// Không cần hàm cleanup — GC tự lo.
