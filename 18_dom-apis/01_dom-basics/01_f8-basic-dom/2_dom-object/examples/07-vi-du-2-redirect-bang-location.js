// Chuyển hướng sau 3 giây
setTimeout(() => {
  document.location.href = "https://example.com";
}, 3000);

// Hoặc dựa trên condition
if (window.location.pathname === '/old-page') {
  window.location.replace('/new-page'); // replace thay vì redirect — không lưu history
}
