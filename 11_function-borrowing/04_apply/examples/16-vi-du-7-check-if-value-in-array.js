function contains(arr, value) {
  return Array.prototype.indexOf.call(arr, value) !== -1;
}
console.log(contains([1, 2, 3], 2)); // true
console.log(contains("hello", "l")); // true (string là array-like)
