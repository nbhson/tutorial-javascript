const fn = () => { yield 1; }; // ❌ SyntaxError
const gen = function*() { yield 1; }; // ✅
