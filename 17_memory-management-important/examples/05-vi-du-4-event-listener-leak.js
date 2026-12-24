const btn = document.getElementById('btn');
const handler = () => console.log('click');
btn.addEventListener('click', handler);
// Quên removeEventListener khi component unmount → handler + closure giữ mãi
btn.removeEventListener('click', handler); // ✅ phải gọi khi không cần
