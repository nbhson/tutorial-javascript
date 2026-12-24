// ❌ LEAK
function create() {
  const big = new Array(1e6).fill('x');
  return function() { console.log('sum', big.length); };
}
const cb = create(); // big được giữ mãi theo cb

// ✅ FIX — tách data không cần ra khỏi closure
function createFixed() {
  const big = new Array(1e6).fill('x');
  const len = big.length; // chỉ giữ number (nhỏ)
  big = null; // cắt reference đến big
  return function() { console.log('len', len); };
}
