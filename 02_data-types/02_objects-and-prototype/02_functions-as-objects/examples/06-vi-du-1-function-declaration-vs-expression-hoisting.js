// Function declaration — HOISTED, gọi trước được
console.log(sum(2, 3)); // 5 ✓
function sum(a, b) { return a + b; }

// Function expression — NOT hoisted, gọi trước sẽ lỗi
// console.log(sub(5, 2)); // ❌ TypeError: sub is not a function
var sub = function (a, b) { return a - b; };
console.log(sub(5, 2)); // 3 — gọi sau khi assign

// Arrow function — NOT hoisted (it's a const/let)
// console.log(div(6, 2)); // ❌ ReferenceError
const div = (a, b) => a / b;
console.log(div(6, 2)); // 3
