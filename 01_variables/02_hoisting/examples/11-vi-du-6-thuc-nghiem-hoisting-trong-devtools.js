// Chạy từng dòng trong Console và quan sát:
console.log(typeof foo);   // "function" — function declaration hoisted
function foo() { return 1; }

console.log(typeof bar);   // "undefined" — var hoisted về undefined
var bar = 2;

console.log(typeof baz);   // ❌ ReferenceError — const/let có TDZ
const baz = 3;
