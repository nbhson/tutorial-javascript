function viec1() { console.log('Việc 1'); }
const btn = document.querySelector('button');
btn.addEventListener('click', viec1);
btn.addEventListener('click', () => console.log('Việc 2'));
setTimeout(() => btn.removeEventListener('click', viec1), 5000);
// Sau 5s: chỉ còn "Việc 2"
