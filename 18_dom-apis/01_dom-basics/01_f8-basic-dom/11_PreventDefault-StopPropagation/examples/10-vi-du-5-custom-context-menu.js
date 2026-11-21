const customMenu = document.querySelector('#context-menu');

document.addEventListener('contextmenu', (e) => {
  e.preventDefault(); // ⭐ chặn native context menu
  customMenu.style.left = e.clientX + 'px';
  customMenu.style.top = e.clientY + 'px';
  customMenu.classList.add('visible');
});

document.addEventListener('click', () => {
  customMenu.classList.remove('visible');
});
