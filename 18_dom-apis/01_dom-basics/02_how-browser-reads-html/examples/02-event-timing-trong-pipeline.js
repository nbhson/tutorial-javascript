// DOMContentLoaded — DOM parse xong, CSSOM có thể chưa xong
document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM ready — elements available');
});

// load — mọi tài nguyên (ảnh, CSS, iframe) load xong
window.addEventListener('load', () => {
  console.log('All resources loaded — images have dimensions');
});
