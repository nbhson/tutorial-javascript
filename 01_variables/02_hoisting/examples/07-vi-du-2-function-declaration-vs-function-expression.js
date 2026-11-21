// Function declaration: hoisted trọn vẹn — gọi trước được
console.log(gapDoi(4));   // 8
function gapDoi(n) {
  return n * 2;
}

// Function expression (arrow): KHÔNG hoisted — gọi trước lỗi
// console.log(gapBa(4)); // ❌ ReferenceError
const gapBa = (n) => n * 3;
console.log(gapBa(4));    // 12 — gọi sau khi khai báo
