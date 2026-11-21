function* fibonacci() {
  let a = 0, b = 1;
  while (true) {
    yield a;           // nhả giá trị hiện tại
    [a, b] = [b, a + b]; // cập nhật cho bước tiếp
  }
}

// Dùng: lấy 10 số đầu
const fib = fibonacci();
for (let i = 0; i < 10; i++) {
  console.log(fib.next().value); // 0, 1, 1, 2, 3, 5, 8, 13, 21, 34
}
