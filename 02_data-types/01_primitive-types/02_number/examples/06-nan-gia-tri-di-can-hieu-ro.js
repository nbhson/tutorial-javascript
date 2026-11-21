// NaN không bằng chính nó — property duy nhất trong IEEE-754
console.log(NaN === NaN);           // false
console.log(NaN == NaN);            // false
console.log(Object.is(NaN, NaN));   // true — cách kiểm tra chính xác

// NaN truyền propagation — mọi phép toán với NaN đều NaN
console.log(NaN + 1);              // NaN
console.log(NaN * 0);              // NaN
console.log(Math.sqrt(-1));        // NaN

// Kiểm tra NaN đúng cách
console.log(Number.isNaN(NaN));    // true
console.log(Number.isNaN('abc'));  // false — 'abc' không phải NaN (khác với global isNaN)
console.log(isNaN('abc'));         // true — global isNaN ép 'abc' → NaN trước khi check
