const link = document.querySelector('a.external');
const btn = link.querySelector('button.toggle');

link.addEventListener("click", (e) => {
  // Nếu click vào link area (không phải button) → navigate
  if (e.target === link) {
    window.location.href = link.href;
  }
});

btn.addEventListener("click", (e) => {
  e.stopPropagation();   // ⭐ không navigate
  e.preventDefault();    // ⭐ không default link behavior
  btn.classList.toggle('active');
});
