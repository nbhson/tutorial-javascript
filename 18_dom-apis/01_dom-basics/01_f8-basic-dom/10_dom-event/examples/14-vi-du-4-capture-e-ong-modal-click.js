const modal = document.querySelector('.modal');

// Capture phase: document → modal
document.addEventListener("click", (e) => {
  if (!modal.contains(e.target)) {
    modal.classList.add('hidden');
  }
}, { capture: true });

// Button close vẫn hoạt động (bubble phase sau capture)
modal.querySelector('.close-btn').addEventListener("click", (e) => {
  e.stopPropagation(); // ngăn bubble lên document
  modal.classList.add('hidden');
});
