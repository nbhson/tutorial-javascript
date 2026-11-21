// Nhanh — DOM đã sẵn sàng, ảnh chưa load
document.addEventListener("DOMContentLoaded", () => {
  initApp(); // DOM manipulation an toàn
});

// Chậm — mọi thứ load xong
window.addEventListener("load", () => {
  lazyLoadImages(); // đo kích thước ảnh an toàn
});
