const cache = new Map();
cache.set(NaN, "not-a-number");
cache.get(NaN); // "not-a-number" ← hoạt động vì Map dùng SameValue

// Nếu dùng ===:
const obj = {};
obj[NaN] = "value";
obj[NaN]; // "value" (JavaScript coerces NaN key to "NaN" string)
