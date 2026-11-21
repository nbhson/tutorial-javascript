// Set cookie
document.cookie = "theme=dark; max-age=86400; path=/";
document.cookie = "userId=abc123; expires=" + new Date(Date.now() + 7*24*3600*1000).toUTCString();

// Đọc cookie — parse manually
function getCookie(name) {
  const match = document.cookie.match(new RegExp('(?:^|; )' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '=([^;]*)'));
  return match ? decodeURIComponent(match[1]) : undefined;
}
console.log(getCookie('theme')); // "dark"
