const btn = document.querySelector('#special-btn');

btn.addEventListener('click', () => console.log('Logger: button clicked'));
btn.addEventListener('click', (e) => {
  e.stopImmediatePropagation(); // ⭐ chặn các handler sau
  console.log('Security check: passed');
});
btn.addEventListener('click', () => console.log('Analytics: track click'));
// Chỉ in: "Logger" → "Security check" — Analytics không chạy
