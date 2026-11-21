// var trong loop — tất cả closure share cùng ONE variable
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("var i =", i), 10);
}
// Kết quả: 3, 3, 3 — vì i = 3 khi setTimeout chạy

// let trong loop — mỗi iteration có binding RIÊNG
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log("let j =", j), 10);
}
// Kết quả: 0, 1, 2 — mỗi closure capture binding của iteration đó
