// isNaN() global — ép kiểu trước kiểm tra (dễ gây nhầm)
console.log(isNaN(20 / 'AC'));  // true (chia cho chuỗi → NaN)
console.log(isNaN('hello'));    // true (ép 'hello' → NaN)

// Number.isNaN() — chính xác hơn, không ép kiểu
console.log(Number.isNaN('hello')); // false — 'hello' không phải NaN
console.log(Number.isNaN(NaN));     // true

// isFinite() — kiểm tra có phải finite number không
console.log(isFinite(Infinity));    // false
console.log(isFinite(NaN));         // false
console.log(isFinite(42));          // true

// Number.isFinite() — strict version, không ép kiểu
console.log(Number.isFinite('42')); // false — string '42' không phải number
console.log(Number.isFinite(42));   // true
