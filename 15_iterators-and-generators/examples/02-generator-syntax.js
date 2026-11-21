// Khai báo generator
function* gen() {
  yield 1;       // Nhả giá trị 1, tạm dừng
  yield 2;       // Nhả giá trị 2, tạm dừng
  return 3;      // Nhả giá trị 3 và kết thúc (done: true)
}

const g = gen();   // ⚠️ chưa chạy! Chỉ tạo iterator
console.log(g.next()); // { value: 1, done: false }
console.log(g.next()); // { value: 2, done: false }
console.log(g.next()); // { value: 3, done: true  }
