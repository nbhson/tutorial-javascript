const btn = document.getElementById('btn');
const handler = () => console.log('click');
btn.addEventListener('click', handler);
// Khi component unmount:
btn.removeEventListener('click', handler); // ✅ phải gọi
// Nếu quên: handler + closure scope sống mãi
