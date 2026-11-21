// var: hoisted về undefined — KHÔNG lỗi
console.log(str);    // undefined
var str = "Hoisting";

// let: hoisted nhưng trong TDZ — ReferenceError
// console.log(x);   // ❌ ReferenceError
let x = 10;
