const fn = (...args) => args;  // ✅ dùng rest
const bad = () => arguments;   // ❌ ReferenceError — arrow không có arguments
