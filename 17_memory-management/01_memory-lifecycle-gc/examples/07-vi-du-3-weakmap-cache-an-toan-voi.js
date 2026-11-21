const elementData = new WeakMap();

function cacheData(element, data) {
  elementData.set(element, data);
}

function getData(element) {
  return elementData.get(element);
}

// Khi element bị remove khỏi DOM và không còn ref nào khác
// → entry trong WeakMap tự động bị GC thu hồi
