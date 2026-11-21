// Generator chuỗi số tự nhiên VÔ HẠN
function* naturalNumbers() {
  let n = 0;
  while (true) yield n;
}

// Trước ES2025: spread ra mảng → treo máy!
// [...naturalNumbers()].filter(...).map(...)  ❌

// ES2025: lazy pipeline — an toàn với chuỗi vô hạn
const result = naturalNumbers()
  .filter(n => n % 2 === 0)     // số chẵn
  .map(n => n * n)              // bình phương
  .take(5)                      // chỉ lấy 5 giá trị
  .toArray();

console.log(result); // [0, 4, 16, 36, 64]
