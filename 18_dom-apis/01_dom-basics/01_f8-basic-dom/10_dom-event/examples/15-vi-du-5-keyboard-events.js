document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
  }
  if (e.ctrlKey && e.key === 's') {
    e.preventDefault(); // chặn browser save dialog
    saveDocument();
  }
});
