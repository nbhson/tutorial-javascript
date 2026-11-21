// Primitive: value copy
let x = "hello";
let y = x;         // sao chép GIÁ TRỊ "hello"
x = "world";
console.log(y);    // "hello" — không đổi, y có bản sao riêng

let a = 42;
let b = a;
a = 100;
console.log(b);    // 42 — b giữ nguyên giá trị ban đầu
