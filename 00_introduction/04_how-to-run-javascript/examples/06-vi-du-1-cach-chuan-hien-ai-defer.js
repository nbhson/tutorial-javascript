// app.js
console.log("Script ngoài file, chạy sau khi DOM sẵn sàng ✓");

const btn = document.getElementById("toggle");
const title = document.getElementById("title");
const info = document.getElementById("info");

// Toggle dark mode
btn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  title.textContent = isDark ? "Chế độ tối" : "Chế độ sáng";
  info.textContent = isDark ? "Đã bật dark mode" : "Đã tắt dark mode";
});
