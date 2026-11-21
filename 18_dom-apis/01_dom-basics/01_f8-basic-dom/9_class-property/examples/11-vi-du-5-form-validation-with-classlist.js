const input = document.querySelector('#email');
input.addEventListener('blur', () => {
  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value);
  input.classList.toggle('error', !isValid);
  input.classList.toggle('success', isValid);
});
