function setThemeCookie(theme) {
  document.cookie = `theme=${theme}; max-age=86400; path=/`;
}
function getThemeCookie() {
  const match = document.cookie.match(/(?:^|;)theme=([^;]*)/);
  return match ? match[1] : 'light';
}
setThemeCookie('dark');
console.log(getThemeCookie()); // "dark"
