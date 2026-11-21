// ❌ LEAK — thiếu let/const
function leak() {
  leakedArray = new Array(1e6).fill(0); // automatic global
}
leak();
console.log(window.leakedArray); // tồn tại mãi

// ✅ FIX
function safe() {
  let safeArray = new Array(1e6).fill(0); // scoped, GC sẽ dọn
}
safe();
