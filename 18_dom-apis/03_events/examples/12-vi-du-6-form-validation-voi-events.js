const form = document.querySelector('#login-form');
const emailInput = form.querySelector('#email');

emailInput.addEventListener('input', (e) => {
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.target.value);
  e.target.classList.toggle('error', !valid);
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!emailInput.classList.contains('error')) {
    fetch('/api/login', { method: 'POST', body: new FormData(form) })
      .then(res => res.json())
      .then(data => console.log('Logged in:', data));
  }
});
