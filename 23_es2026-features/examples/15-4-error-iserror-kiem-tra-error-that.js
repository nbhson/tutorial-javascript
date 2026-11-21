// ES2026: Error.isError — kiem tra theo tag nội bộ của engine
Error.isError(new Error('x'));        // true
Error.isError(new TypeError('x'));    // true
Error.isError('Error');               // false
Error.isError({ name: 'Error', message: 'x', stack: '...' }); // false — giả mạo không qua được
Error.isError(iframeWindow.Error('x')); // true ✅ — cross-realm vẫn đúng
