// Primitive — copy by value
let a = 1;
let b = a;        // sao chép GIÁ TRỊ
a = 2;
console.log(b);   // 1 — b không hề thay đổi

// Object — copy by reference
let obj1 = { x: 1 };
let obj2 = obj1;  // cả hai trỏ CÙNG MỘT object
obj1.x = 99;
console.log(obj2.x);  // 99 — obj2 cũng đổi theo!
