const imgs = document.querySelectorAll("[data-src]");
imgs.forEach(img => {
  img.addEventListener("load", () => {
    img.classList.add('loaded');
  });
  img.src = img.getAttribute("data-src"); // trigger load
});
