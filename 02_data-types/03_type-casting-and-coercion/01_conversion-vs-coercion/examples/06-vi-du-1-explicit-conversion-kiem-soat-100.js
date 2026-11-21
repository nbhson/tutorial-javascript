// String conversion
console.log(String(123), typeof String(123));   // "123" string
console.log(String(null), typeof String(null)); // "null" string

// Number conversion
console.log(Number("42"), typeof Number("42")); // 42 number
console.log(Number("  "), typeof Number("  ")); // 0    number — whitespace → 0!
console.log(Number("abc"), typeof Number("abc"));// NaN  number — not a number!

// Boolean conversion
console.log(Boolean(0), typeof Boolean(0));    // false boolean
console.log(Boolean(""), typeof Boolean(""));  // false boolean
console.log(Boolean([]), typeof Boolean([]));   // true  boolean — array rỗng vẫn truthy!
console.log(Boolean("0"), typeof Boolean("0")); // true  boolean — string "0" không rỗng!
