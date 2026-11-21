document.addEventListener('keydown', (e) => {
  // Ctrl+S — save
  if (e.ctrlKey && e.key === 's') {
    e.preventDefault();
    saveDocument();
  }
  // Escape — close modal
  if (e.key === 'Escape') closeModal();
  // Arrow keys — navigate
  if (e.key === 'ArrowRight') nextSlide();
  if (e.key === 'ArrowLeft') prevSlide();
});
