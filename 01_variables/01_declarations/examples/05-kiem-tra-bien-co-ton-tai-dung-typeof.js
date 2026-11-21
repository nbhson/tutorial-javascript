var x = 10;
console.log(typeof x !== "undefined");  // true — biến tồn tại

console.log(typeof z !== "undefined");  // false — z chưa bao giờ khai báo
// Không lỗi ReferenceError vì typeof an toàn với undeclared variables
