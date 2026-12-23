function div(a, b) {
  if (b === 0) throw new Error("divide by zero");
  return a / b;
}

// Không có try/catch — chương trình dừng
div(1, 0);
// Uncaught Error: divide by zero
//    at div (<anonymous>:3:23)
//    at <anonymous>:7:1
