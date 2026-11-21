// String
console.log(String(123), String(null), String(undefined));
// "123" "null" "undefined"

// Number — edge cases
console.log(Number("42"), Number("  "), Number("abc"), Number(true));
// 42 0 NaN 1

// Boolean
console.log(Boolean(0), Boolean(""), Boolean([]), Boolean({}), Boolean("0"));
// false false true true true

// BigInt
console.log(BigInt("123"));         // 123n
console.log(BigInt(123));           // 123n
// console.log(BigInt("12.3"));     // ❌ SyntaxError

// parseInt vs Number
console.log(parseInt("12px", 10));  // 12   — CSS parsing
console.log(Number("12px"));        // NaN  — pure number required
console.log(parseFloat("3.14rem")); // 3.14 — decimal CSS
