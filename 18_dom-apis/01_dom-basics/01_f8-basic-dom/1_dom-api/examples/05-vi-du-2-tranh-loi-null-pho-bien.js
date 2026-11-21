const el = document.getElementById("no-exist");
if (el) {
  el.textContent = "An toàn vì đã check null";
} else {
  console.warn("Element không tồn tại");
  // Có thể: khởi tạo element thay thế, hoặc skip operation
}
