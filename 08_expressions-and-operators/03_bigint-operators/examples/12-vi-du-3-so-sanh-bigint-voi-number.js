// So sánh được giữa BigInt và Number
console.log(10n > 9);   // true
console.log(10n >= 10); // true
console.log(10n < 11);  // true

// Nhưng === phân biệt kiểu
console.log(10n === 10); // false — khác kiểu (bigint vs number)
console.log(10n == 10);  // true  — == ép kiểu, so sánh giá trị

// ✅ Best practice: so sánh cùng kiểu
console.log(10n === 10n); // true
