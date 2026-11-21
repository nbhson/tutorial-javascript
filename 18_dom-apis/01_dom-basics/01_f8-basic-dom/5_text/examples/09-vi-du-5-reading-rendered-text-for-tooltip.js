const el = document.querySelector('.tooltip-target');
el.addEventListener('mouseenter', () => {
  const visibleText = el.innerText; // chỉ text người dùng nhìn thấy
  showTooltip(visibleText);
});
