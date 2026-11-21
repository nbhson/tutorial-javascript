// Property assignment (chỉ 1 handler)
el.onclick = function(e) { console.log(e); };

// addEventListener (nhiều handler, có thể gỡ)
el.addEventListener('click', handler, { capture: false, once: false, passive: false });
el.removeEventListener('click', handler);
