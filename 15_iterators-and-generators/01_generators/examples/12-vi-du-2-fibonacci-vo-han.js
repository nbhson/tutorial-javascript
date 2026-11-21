function* fibonacci() {
  let a = 0, b = 1;
  while (true) {
    yield a;                        // nhả số Fibonacci hiện tại
    [a, b] = [b, a + b];           // tính số tiếp theo
  }
}

const fib = fibonacci();
for (let i = 0; i < 10; i++) {
  console.log(fib.next().value);    // 0, 1, 1, 2, 3, 5, 8, 13, 21, 34
}
