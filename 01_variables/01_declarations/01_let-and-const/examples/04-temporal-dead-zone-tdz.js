console.log(x);  // ❌ ReferenceError: Cannot access 'x' before initialization
let x = 10;

console.log(y);  // undefined — var hoisted về undefined, KHÔNG lỗi
var y = 20;
