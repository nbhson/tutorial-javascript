const x = 10n;
const y = 3n;

console.log(x + y);     // 13n
console.log(x - y);     // 7n
console.log(x * y);     // 30n
console.log(x / y);     // 3n  ← CHIA LẤY PHẦN NGUYÊN!
console.log(x % y);     // 1n
console.log(x ** y);    // 1000n

// ⚠️ Không trộn kiểu
try {
  console.log(x + 1);   // ❌ TypeError: Cannot mix BigInt and other types
} catch (e) {
  console.log("Mix error:", e.message);
}

// Chuyển kiểu an toàn
console.log(Number(x) + 1);   // 11 — bigint → number (mất precision nếu quá lớn)
console.log(x + BigInt(1));   // 11n — number → bigint
