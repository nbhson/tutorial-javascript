// Cách 1: DOMContentLoaded — DOM parse xong
document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM ready — elements available');
  const el = document.getElementById('app');
  console.log('Element found:', !!el);
});

// Cách 2: window.load — mọi tài nguyên xong
window.addEventListener('load', () => {
  console.log('All resources loaded — images have dimensions');
  const img = document.querySelector('img');
  console.log('Image natural size:', img?.naturalWidth, 'x', img?.naturalHeight);
});
