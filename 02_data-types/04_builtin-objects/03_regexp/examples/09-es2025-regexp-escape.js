// ❌ Trước: tự viết helper, dễ sót ký tự
function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); // chưa đầy đủ
}

// ✅ ES2025: RegExp.escape() — chuẩn hóa, xử lý mọi syntax char + lone surrogate
const query = "a+b (c)";
const re2 = new RegExp(RegExp.escape(query));
console.log(re2.test(query)); // true — match literal chính xác
console.log(re2.test("aab c")); // false
