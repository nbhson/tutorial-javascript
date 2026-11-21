// ── Explicit Conversion — bạn chủ động gọi hàm ──
console.log(String(123));      // "123" — number → string
console.log(Number("42"));     // 42 — string → number
console.log(Boolean(0));       // false — number → boolean
console.log(Boolean(""));      // false — empty string → false
console.log(Boolean([]));      // true — array rỗng vẫn truthy!

// ── Implicit Coercion — engine tự ép kiểu ──
console.log("5" + 3);          // "53"  — + có string → nối chuỗi
console.log("5" - 3);          // 2     — - luôn ép number
console.log("5" * 2);          // 10    — * luôn ép number
console.log(null == undefined); // true  — == loosely compare
