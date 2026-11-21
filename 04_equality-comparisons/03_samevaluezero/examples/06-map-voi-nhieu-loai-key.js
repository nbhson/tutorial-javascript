const cache = new Map();

// Các key đều khác nhau
cache.set("str", "string");
cache.set(123, "number");
cache.set(NaN, "not-a-number");
cache.set(null, "null-value");
cache.set(undefined, "undefined-value");
cache.set(-0, "negative-zero");
cache.set(+0, "positive-zero"); // ghi đè -0 vì SameValueZero

console.log(cache.size); // 6 (NaN, -0, +0 hợp nhất thành 1)
