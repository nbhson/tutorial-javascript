// Bẫy 4: round với số âm
console.log(Math.round(-1.5));   // -1 — "lên" là về phía +∞
console.log(Math.floor(-1.5));   // -2 — "xuống" là về phía -∞
console.log(Math.trunc(-1.5));   // -1 — cắt thập phân, tiến về 0

// Bẫy 6: mảng lớn
const huge = new Array(200000).fill(0).map((_, i) => i);
// Math.max(...huge);            // ❌ RangeError: Maximum call stack size exceeded
console.log(huge.reduce((a, b) => (a > b ? a : b))); // ✅ 199999
