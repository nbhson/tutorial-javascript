// TDZ: từ đầu scope đến dòng let
console.log(a);  // ❌ ReferenceError: Cannot access 'a' before initialization
let a = 1;

console.log(b);  // undefined — var hoisted về undefined (không lỗi)
var b = 2;

// Function declaration: hoisted trọn vẹn — gọi trước định nghĩa OK
console.log(sum(2, 3));    // 5 — function declaration được hoist
function sum(x, y) {
  return x + y;
}
