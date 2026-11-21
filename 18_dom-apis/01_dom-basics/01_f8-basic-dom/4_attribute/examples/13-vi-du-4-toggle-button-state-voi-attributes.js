const btn = document.querySelector('#submit-btn');

btn.addEventListener('click', async () => {
  // Loading state
  btn.setAttribute('disabled', 'disabled');
  btn.setAttribute('aria-busy', 'true');
  btn.textContent = 'Đang xử lý...';
  
  try {
    await fetch('/api/submit', { method: 'POST', body: formData });
    btn.textContent = 'Thành công!';
    btn.setAttribute('aria-live', 'polite');
  } catch (err) {
    btn.textContent = 'Lỗi, thử lại';
    btn.setAttribute('aria-live', 'assertive');
  } finally {
    btn.removeAttribute('disabled');
    btn.removeAttribute('aria-busy');
  }
});
