// isNaN (deprecated) — ép kiểu ngầm
console.log(isNaN("abc"));    // true  — "abc" → NaN
console.log(isNaN(null));     // false — null → 0
console.log(isNaN(undefined)); // true  — undefined → NaN

// Number.isNaN — không ép kiểu, chính xác hơn
console.log(Number.isNaN("abc"));  // false
console.log(Number.isNaN(NaN));    // true
console.log(Number.isNaN(undefined)); // false

// isFinite — kiểm tra số hữu hạn
console.log(isFinite(42));      // true
console.log(isFinite(Infinity)); // false
console.log(isFinite("abc"));   // false — ép kiểu: "abc" → NaN → false
console.log(isFinite(null));    // true — null → 0

// Number.isFinite — không ép kiểu
console.log(Number.isFinite("abc")); // false
console.log(Number.isFinite(42));    // true
