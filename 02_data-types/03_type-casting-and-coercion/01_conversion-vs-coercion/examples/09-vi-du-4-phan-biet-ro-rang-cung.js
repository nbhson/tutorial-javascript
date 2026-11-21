const value = "5";

// Explicit: bạn gọi Number() → kết quả 5
const explicit = Number(value);
console.log(explicit);         // 5 — number type
console.log(typeof explicit);  // "number"

// Implicit: engine tự ép trong phép - → kết quả 5
const implicit = value - 0;   // coerce "5" to 5
console.log(implicit);         // 5 — number type
console.log(typeof implicit);  // "number"

// Cùng kết quả số, nhưng:
// Explicit: readable, predictable, intent clear
// Implicit: magical, hard to trace, easy to miss in review
