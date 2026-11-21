window.addEventListener("scroll", () => {
  // Chỉ đọc scroll position, không preventDefault
  // { passive: true } giúp browser optimize
  const scrolled = window.pageYOffset;
  console.log('Scrolled:', scrolled);
}, { passive: true });
