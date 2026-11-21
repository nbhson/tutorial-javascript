function* gen() {
  yield 1;
  // thiếu return → lần next() cuối trả { value: undefined, done: true }
  // Nên explicit return để giá trị cuối rõ ràng
}
