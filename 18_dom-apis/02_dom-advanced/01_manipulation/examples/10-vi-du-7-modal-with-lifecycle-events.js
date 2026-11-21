const modal = document.querySelector('.modal');
const overlay = document.querySelector('.modal-overlay');

function openModal() {
  modal.classList.add('visible');
  overlay.addEventListener('click', closeModal);
  document.addEventListener('keydown', handleKey);
}

function closeModal() {
  modal.classList.remove('visible');
  overlay.removeEventListener('click', closeModal);
  document.removeEventListener('keydown', handleKey);
}

function handleKey(e) {
  if (e.key === 'Escape') closeModal();
}
