// ❌ Sai — object không tự convert
fetch("/api/users", {
  method: "POST",
  body: { name: "John" } // → "[object Object]"
});

// ✅ Đúng
fetch("/api/users", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name: "John" })
});
