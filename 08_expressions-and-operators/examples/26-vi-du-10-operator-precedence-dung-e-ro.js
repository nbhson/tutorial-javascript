// Không dùng () — đọc theo precedence
console.log(1 + 2 * 3);     // 7 — * ưu tiên cao hơn +
console.log((1 + 2) * 3);   // 9 — () ép tính trước

// Ternary precedence thấp hơn many operators
console.log(true ? 1 : 2 + 3);     // 1 — ternary đánh giá trước +
console.log(true ? 1 : (2 + 3));   // 1 — rõ ràng hơn

// typeof có precedence cao hơn ===
console.log(typeof "hi" === "string"); // true
console.log(typeof ("hi" === "string")); // "boolean" ← khác!
