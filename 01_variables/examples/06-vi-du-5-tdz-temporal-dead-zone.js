// let/const có TDZ: từ đầu scope đến dòng khai báo
console.log(x);  // ❌ ReferenceError: Cannot access 'x' before initialization
let x = 10;

// var không có TDZ — hoisted về undefined
console.log(y);  // undefined (không lỗi!)
var y = 20;
