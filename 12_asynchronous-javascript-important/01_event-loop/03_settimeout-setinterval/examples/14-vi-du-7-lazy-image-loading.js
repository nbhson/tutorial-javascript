const images = document.querySelectorAll("img[data-src]");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      setTimeout(() => {
        img.src = img.dataset.src; // load sau khi visible
      }, 100); // delay nhẹ để không burst load
      observer.unobserve(img);
    }
  });
});

images.forEach(img => observer.observe(img));
