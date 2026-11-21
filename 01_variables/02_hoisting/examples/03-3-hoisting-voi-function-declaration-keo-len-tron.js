console.log(sum(6, 9));  // 15 — hàm được hoist trọn vẹn
function sum(a, b) {
  return a + b;
}
// Quy trình thực tế:
// function sum(a, b) { ... }  ← creation phase: hàm sẵn sàng dùng
// console.log(sum(6, 9));     ← execution phase: gọi được ngay
