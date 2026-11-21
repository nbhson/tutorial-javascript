function showAll() {
  // arguments là array-like, không có push
  const arr = [];
  Array.prototype.push.call(arr, ...arguments); // spread arguments vào push
  return arr;
}
console.log(showAll(1, 2, 3)); // [1, 2, 3]
