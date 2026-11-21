// Hide content until CSS loaded
document.addEventListener('DOMContentLoaded', () => {
  document.body.style.opacity = '0';
});
window.addEventListener('load', () => {
  document.body.classList.add('loaded'); // CSS transition fade in
});
