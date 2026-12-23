// Ví dụ về lỗi phổ biến và cách sửa
try {
  // Lỗi: document.getElementById chưa tồn tại vì script chạy trước DOM
  const el = document.getElementById("missing");
  console.log(el.textContent); // TypeError: Cannot read properties of null
} catch (err) {
  console.error("Lỗi:", err.message);
}

// Cách sửa: đặt script sau DOM hoặc dùng defer
// Hoặc đợi DOM ready:
document.addEventListener("DOMContentLoaded", () => {
  const el = document.getElementById("missing");
  console.log(el ? el.textContent : "Element not found");
});
