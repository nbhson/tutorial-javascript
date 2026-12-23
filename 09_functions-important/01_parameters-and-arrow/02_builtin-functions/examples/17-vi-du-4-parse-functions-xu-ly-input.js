// parseInt — cắt đến ký tự đầu không phải số
console.log(parseInt("42px"));     // 42
console.log(parseInt("42.5px"));   // 42 — cắt phần thập phân
console.log(parseInt("abc42"));    // NaN — không bắt đầu bằng số
console.log(parseInt("  42  "));   // 42 — ignore whitespace

// Truyền radix rõ ràng
console.log(parseInt("1010", 2));  // 10 — binary
console.log(parseInt("ff", 16));   // 255 — hexadecimal
console.log(parseInt("010", 10));  // 10 — explicit decimal (avoid octal)

// parseFloat — giữ phần thập phân
console.log(parseFloat("3.14em")); // 3.14
console.log(parseFloat("2.5px"));  // 2.5
