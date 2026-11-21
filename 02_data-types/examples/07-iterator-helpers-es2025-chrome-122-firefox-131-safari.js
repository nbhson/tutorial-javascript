// Chuỗi vô hạn vẫn an toàn nhờ lazy evaluation
function* naturalNumbers() { let n = 0; while (true) yield n; }

const result = naturalNumbers()
  .filter(n => n % 2 === 0)
  .map(n => n * n)
  .take(5)
  .toArray();
console.log(result); // [0, 4, 16, 36, 64]
