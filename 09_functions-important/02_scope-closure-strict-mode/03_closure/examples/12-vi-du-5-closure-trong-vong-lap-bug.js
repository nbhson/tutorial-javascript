// ❌ Bug — var share same closure scope
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("var bug:", i), 10);
}
// Kết quả: 3 3 3 — vì i = 3 khi timeout callback chạy

// ✅ Fix — let tạo block scope, mỗi iter có closure riêng
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log("let fix:", i), 10);
}
// Kết quả: 0 1 2 — mỗi setTimeout closure capture i riêng

// ✅ Fix — IIFE tạo scope riêng cho mỗi iter
for (var j = 0; j < 3; j++) {
  (function(index) {
    setTimeout(() => console.log("IIFE fix:", index), 10);
  })(j);
}
// Kết quả: 0 1 2
