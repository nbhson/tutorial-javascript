   btn.addEventListener('click', () => console.log('x')); // ❌ không remove được
   const handler = () => console.log('x');
   btn.addEventListener('click', handler);
   btn.removeEventListener('click', handler); // ✅
