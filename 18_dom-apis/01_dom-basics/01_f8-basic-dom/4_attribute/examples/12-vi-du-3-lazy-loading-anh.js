const imgs = document.querySelectorAll("[data-src]");
imgs.forEach(img => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        img.src = img.getAttribute("data-src");
        observer.unobserve(img);
      }
    });
  }, { rootMargin: '50px' });
  observer.observe(img);
});
