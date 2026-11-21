// Chuỗi vô hạn — trước ES2025 phải break thủ công
function* naturalNumbers() {
  let n = 0;
  while (true) yield n;
}

// ✅ ES2025: pipeline lazy — không bao giờ tràn bộ nhớ
const squares = naturalNumbers()
  .filter(n => n % 2 === 0)
  .map(n => n * n)
  .take(5)
  .toArray();
console.log(squares); // [0, 4, 16, 36, 64]

// some/every/find — dừng sớm trên chuỗi vô hạn
console.log(naturalNumbers().some(n => n > 3)); // true (dừng tại 4)
console.log(naturalNumbers().find(n => n > 100)); // 101

// drop + reduce
const total = [1, 2, 3, 4, 5].values().drop(2).reduce((s, x) => s + x, 0);
console.log(total); // 12
