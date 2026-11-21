const el = document.querySelector('.box');

// className — string, manual manipulation
el.className += ' active';        // ⚠️ có thể duplicate: "box active active"
el.className = el.className.replace(/\bactive\b/g, ''); // ⚠️ phức tạp

// classList — safe, clean
el.classList.add('active');       // ✅ không duplicate
el.classList.remove('active');    // ✅ an toàn
el.classList.toggle('active');    // ✅ bật/tắt
el.classList.contains('active');  // ✅ check
