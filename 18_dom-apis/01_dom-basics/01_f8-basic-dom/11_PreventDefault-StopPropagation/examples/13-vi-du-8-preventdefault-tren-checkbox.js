const checkbox = document.querySelector('#agree-checkbox');
const submitBtn = document.querySelector('#submit-btn');

checkbox.addEventListener('change', (e) => {
  submitBtn.disabled = !e.target.checked;
});

form.addEventListener('submit', (e) => {
  if (!checkbox.checked) {
    e.preventDefault(); // ⭐ không submit nếu chưa tick
    checkbox.focus();
    alert('Vui lòng đồng ý điều khoản');
  }
});
