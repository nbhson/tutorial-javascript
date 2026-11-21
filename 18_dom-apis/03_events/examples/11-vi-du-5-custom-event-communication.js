// Component A dispatches
const btn = document.querySelector('#btn-a');
btn.addEventListener('click', () => {
  btn.dispatchEvent(new CustomEvent('custom-action', {
    detail: { message: 'Hello from A' },
    bubbles: true,
    composed: true
  }));
});

// Component B listens (even across shadow boundary)
document.addEventListener('custom-action', (e) => {
  console.log('Received:', e.detail.message);
});
