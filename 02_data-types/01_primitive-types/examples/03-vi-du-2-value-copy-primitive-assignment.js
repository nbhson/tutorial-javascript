let a = 1;
let b = a;       // sao chép GIÁ TRỊ (1) vào ô nhớ mới
a = 2;           // đổi a, b vẫn nguyên
console.log(b);  // 1 — b không hề thay đổi

// So sánh với object (reference copy):
let objA = { x: 1 };
let objB = objA;      // copy THAM CHIẾU (cùng object trong heap)
objA.x = 99;
console.log(objB.x);  // 99 — objB cũng đổi theo!
