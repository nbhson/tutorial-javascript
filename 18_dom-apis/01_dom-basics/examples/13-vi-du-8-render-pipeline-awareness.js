// DOMContentLoaded: DOM parse xong, ảnh chưa load
document.addEventListener('DOMContentLoaded', () => {
  initApp(); // an toàn gọi DOM manipulation
});

// load: mọi tài nguyên (ảnh, CSS) đã xong
window.addEventListener('load', () => {
  lazyLoadImages(); // đo kích thước ảnh an toàn
});
