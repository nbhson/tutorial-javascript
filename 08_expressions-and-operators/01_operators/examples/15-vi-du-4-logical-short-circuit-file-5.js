// && — short-circuit AND
console.log(0 && console.log("không chạy")); // 0 — không evaluate right side
console.log(5 && console.log("chạy"));       // undefined — in "chạy", trả về result của console.log

// || — short-circuit OR
console.log(0 || 42);   // 42
console.log(5 || 42);   // 5

// Giá trị mặc định
const config = { timeout: 0 };
const timeout = config.timeout || 5000; // 0 là falsy → dùng 5000 ← có thể không mong muốn!
// ✅ Dùng ?? thay ||
const timeout2 = config.timeout ?? 5000; // 0 — chỉ null/undefined mới fallback
