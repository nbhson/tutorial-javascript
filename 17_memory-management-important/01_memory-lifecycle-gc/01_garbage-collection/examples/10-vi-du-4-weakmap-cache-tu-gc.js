const elementCache = new WeakMap();

function cacheElementInfo(el, info) {
  elementCache.set(el, info);
}

function getInfo(el) {
  return elementCache.get(el);
}

// Khi el bị remove khỏi DOM và không còn ref nào khác
// → entry trong WeakMap tự GC — không leak
