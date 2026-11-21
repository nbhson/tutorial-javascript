const deadline = new Date("2024-12-25T00:00:00");

// ❌ Mutable — sửa thẳng object gốc
// deadline.setDate(deadline.getDate() + 7);

// ✅ Clone rồi mới sửa
function addDays(date, days) {
  const copy = new Date(date.getTime()); // clone an toàn
  copy.setDate(copy.getDate() + days);   // engine tự xử lý month/year overflow
  return copy;
}

const extended = addDays(deadline, 10);
console.log(deadline.toLocaleDateString("vi-VN"));  // 25/12/2024 — gốc giữ nguyên
console.log(extended.toLocaleDateString("vi-VN"));  // 1/1/2025 — tự sang năm!
