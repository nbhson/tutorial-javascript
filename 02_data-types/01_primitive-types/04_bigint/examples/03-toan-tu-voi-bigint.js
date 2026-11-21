const a = 10n;
const b = 3n;

console.log(a + b);            // 13n  — cộng
console.log(a - b);            // 7n   — trừ
console.log(a * b);            // 30n  — nhân
console.log(a / b);            // 3n   — CHIA LẤY PHẦN NGUYÊN (khác number!)
console.log(a % b);            // 1n   — modulo
console.log(a ** b);           // 1000n — lũy thừa
console.log(-a);               // -10n — unary negate

// ⚠️ PHÉP CHIA KHÁC SỐ: 10n / 3n = 3n (không phải 3.333...)
console.log(10n / 3n);         // 3n — phần nguyên
