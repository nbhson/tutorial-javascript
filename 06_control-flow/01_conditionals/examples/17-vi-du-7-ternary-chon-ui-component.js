const isLoggedIn = true;
const avatar = isLoggedIn
  ? '<img src="/avatar.jpg" alt="Avatar">'
  : '<span class="guest">Khách</span>';
console.log(avatar);
// <img src="/avatar.jpg" alt="Avatar">
