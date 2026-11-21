// ✅ AN TOÀN — WeakMap tự GC
const elementMeta = new WeakMap();

function addMeta(element, meta) {
  elementMeta.set(element, meta);
}

function getMeta(element) {
  return elementMeta.get(element);
}

// Khi element bị remove khỏi DOM và không còn ref khác
// → entry trong WeakMap tự GC — không leak
