// ✅ Không lỗi — undefined
console.log(typeof undeclaredVariable); // "undefined"

// ❌ Lỗi — ReferenceError
console.log(undeclaredVariable); // ReferenceError: undeclaredVariable is not defined

// Ứng dụng: safe check
if (typeof window !== "undefined") {
  // code chỉ chạy trong browser
}
