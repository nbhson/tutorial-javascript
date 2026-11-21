function createCounter() {
  let count = 0; // biến "bị đóng gói" trong closure
  return () => ++count; // hàm con nhớ count từ scope ngoài
}
const c = createCounter();
console.log(c(), c(), c()); // 1 2 3 — mỗi lần gọi tăng dần
// count = 0 ban đầu, nhưng sau mỗi lần gọi c(), count được giữ lại
