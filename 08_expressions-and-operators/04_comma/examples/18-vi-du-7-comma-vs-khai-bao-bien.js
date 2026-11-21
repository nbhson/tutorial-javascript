// Đây là KHAI BÁO BIẾN (không phải comma operator)
let a = 1, b = 2;
console.log(a, b); // 1 2

// Đây MỚI là COMMA OPERATOR
let c = (1, 2);
console.log(c); // 2 — c chỉ nhận giá trị cuối

// Hỗn hợp — dễ nhầm
let x = (1, 2), y = 3;
console.log(x, y); // 2 3 — x nhận 2 (result of comma), y = 3 (separate declaration)
