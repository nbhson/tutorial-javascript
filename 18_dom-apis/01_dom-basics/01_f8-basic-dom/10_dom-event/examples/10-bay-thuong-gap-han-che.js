   btn.addEventListener('click', () => console.log('x'));
   btn.removeEventListener('click', () => console.log('x')); // ❌ KHÔNG work — khác function reference
