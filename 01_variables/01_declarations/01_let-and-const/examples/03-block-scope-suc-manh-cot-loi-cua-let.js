// var: function-scoped — thoát khỏi block
if (true) {
  var legacy = "ES5";
}
console.log(legacy);  // "ES5" — var thoát khỏi if!

// let: block-scoped — chỉ tồn tại trong {}
if (true) {
  const modern = "ES6+";
}
// console.log(modern);  // ❌ ReferenceError: modern is not defined
