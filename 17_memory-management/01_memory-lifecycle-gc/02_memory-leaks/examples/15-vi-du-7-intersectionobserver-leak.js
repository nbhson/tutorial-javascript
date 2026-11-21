// ❌ LEAK — observer không disconnect
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
});
observer.observe(document.querySelector('.item'));
// Component unmount → observer vẫn live, giữ reference đến .item

// ✅ FIX
const observer = new IntersectionObserver(...);
// Khi unmount:
observer.disconnect(); // ✅ clear all observations
