document.addEventListener('keydown', (e) => {
  // Ctrl+S — save
  if (e.ctrlKey && e.key === 's') {
    e.preventDefault(); // ⭐ chặn browser save dialog
    saveDocument();
  }
  // Escape — close modal
  if (e.key === 'Escape') {
    closeModal();
  }
  // F5 — prevent reload (example)
  if (e.key === 'F5') {
    e.preventDefault();
    softRefresh();
  }
});
