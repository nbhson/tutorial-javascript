function* gen() { yield 1; yield 2; }
const g = gen();
console.log([...g]);  // [1, 2]
console.log([...g]);  // []  ← đã done, phải tạo generator mới
