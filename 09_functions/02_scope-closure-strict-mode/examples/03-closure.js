function createCounter() {
  let count = 0; // biến "bị giữ lại" bởi closure
  return function() {
    return ++count; // hàm con nhớ count từ scope ngoài
  };
}
const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
