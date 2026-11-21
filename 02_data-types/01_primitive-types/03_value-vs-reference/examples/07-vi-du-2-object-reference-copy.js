// Object: reference copy
let obj1 = { a: 1, b: 2 };
let obj2 = obj1;         // cả hai trỏ CÙNG object trong heap
obj1.a = 99;             // sửa obj1
console.log(obj2.a);     // 99 — obj2 cũng đổi theo!
console.log(obj1 === obj2); // true — cùng reference

// Object.freeze — shallow immutable
const frozen = Object.freeze({ x: 1, y: 2 });
frozen.x = 99;            // silently fails (hoặc TypeError in strict mode)
console.log(frozen.x);    // 1 — không đổi
