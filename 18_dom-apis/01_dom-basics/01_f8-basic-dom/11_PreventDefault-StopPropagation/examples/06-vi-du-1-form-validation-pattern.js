const form = document.querySelector('#login-form');
const emailInput = form.querySelector('#email');

form.addEventListener("submit", (e) => {
  e.preventDefault(); // ⭐ dừng reload trang
  
  const email = emailInput.value.trim();
  if (!email.includes('@')) {
    emailInput.classList.add("error");
    emailInput.focus();
    return;
  }
  
  emailInput.classList.remove("error");
  // process form via fetch/AJAX
  fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email })
  })
  .then(res => res.json())
  .then(data => console.log('Logged in:', data))
  .catch(err => console.error('Login failed:', err));
});
