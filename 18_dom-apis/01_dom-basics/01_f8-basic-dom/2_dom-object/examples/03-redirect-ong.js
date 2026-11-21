// Chuyển hướng sau 3 giây
setTimeout(() => {
  document.location.href = "https://example.com";
}, 3000);

// Redirect dựa trên điều kiện
if (!isLoggedIn()) {
  document.location.href = "/login";
}
