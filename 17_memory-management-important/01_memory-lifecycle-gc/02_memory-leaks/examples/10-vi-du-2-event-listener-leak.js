// ❌ LEAK — không remove
const btn = document.getElementById('btn');
btn.addEventListener('click', () => console.log('click'));
// Component unmount → listener vẫn sống

// ✅ FIX — lưu reference để remove
const btn = document.getElementById('btn');
const handler = (e) => console.log('click');
btn.addEventListener('click', handler);
// Khi unmount:
btn.removeEventListener('click', handler);
