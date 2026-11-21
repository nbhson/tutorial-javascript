// DOM ready — safe to manipulate DOM
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector('#action-btn');
  btn.addEventListener('click', handleAction);
  console.log('DOM ready — can access all elements');
});

// All resources loaded — safe to measure images
window.addEventListener("load", () => {
  document.querySelectorAll('img').forEach(img => {
    console.log(`${img.src}: ${img.naturalWidth}x${img.naturalHeight}`);
  });
  initLazyLoading();
  console.log('All resources loaded');
});
