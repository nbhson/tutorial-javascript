// Tìm element
const btn = document.querySelector('#myButton');
if (!btn) { console.warn('Button not found'); }

// Đổi nội dung
btn.textContent = 'Đã click';

// Gắn sự kiện
btn.addEventListener('click', () => {
  console.log('clicked!');
  btn.style.backgroundColor = 'blue';
});
