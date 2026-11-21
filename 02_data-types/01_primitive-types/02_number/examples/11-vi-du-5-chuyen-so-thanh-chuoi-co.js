const num = 42.6789;

console.log(num.toString());           // "42.6789"
console.log(num.toFixed(2));           // "42.68" — làm tròn 2 chữ số
console.log(num.toExponential());      // "4.26789e+1"
console.log(num.toPrecision(4));       // "42.68" — 4 significant digits

// String() an toàn cho mọi giá trị
console.log(String(42));               // "42"
console.log(String(null));             // "null"
console.log(String(undefined));        // "undefined"

// parseInt/parseFloat — trích số từ chuỗi
console.log(parseInt("42px", 10));     // 42 — base 10 rõ ràng
console.log(parseFloat("3.14rem"));    // 3.14
console.log(parseInt("abc123"));       // NaN — không bắt đầu bằng số
console.log(parseInt("12abc"));        // 12 — dừng tại ký tự không phải số
