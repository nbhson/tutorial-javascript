// ES2026: Iterator.concat — ghep lazy, mot dong, chuan
const combined = Iterator.concat(list1.values(), list2.values(), generator());
for (const item of combined) {
  console.log(item); // duyệt list1 hết → list2 → generator, KHÔNG tạo mảng trung gian
}

// Kết hợp với iterator helpers (ES2025) — toàn pipeline lazy
Iterator.concat(a, b)
  .filter(x => x.active)
  .map(x => x.name)
  .take(10)
  .toArray();
