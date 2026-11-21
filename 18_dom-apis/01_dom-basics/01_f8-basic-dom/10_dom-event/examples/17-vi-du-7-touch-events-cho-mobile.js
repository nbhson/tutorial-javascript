const slider = document.querySelector('.slider');
let startX = 0;

slider.addEventListener('touchstart', (e) => {
  startX = e.touches[0].clientX;
}, { passive: true });

slider.addEventListener('touchmove', (e) => {
  const diff = e.touches[0].clientX - startX;
  slider.style.transform = `translateX(${diff}px)`;
}, { passive: true });

slider.addEventListener('touchend', () => {
  if (Math.abs(startX - /* end pos */) > 50) {
    console.log('Swipe detected');
  }
});
