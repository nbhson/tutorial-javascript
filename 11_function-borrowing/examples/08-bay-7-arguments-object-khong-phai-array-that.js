function showArgs() {
  Array.prototype.slice.call(arguments); // ✅ chuyển thành array
  arguments.map(x => x);                 // ❌ TypeError — arguments không có map
}
