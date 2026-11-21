const scores = [88, 95, 72, 91, 79];

// Cách 1: spread (mảng nhỏ — OK)
console.log(Math.max(...scores));            // 95
console.log(Math.min(...scores));            // 72

// Cách 2: reduce (an toàn mọi kích thước)
const max = scores.reduce((a, b) => Math.max(a, b), -Infinity);
const min = scores.reduce((a, b) => Math.min(a, b), Infinity);
console.log(max, min);                       // 95 72

// Cách 3: tìm object theo field
const students = [
  { name: "An", score: 85 },
  { name: "Bình", score: 92 },
  { name: "Cường", score: 78 },
];
const top = students.reduce((a, b) => (a.score > b.score ? a : b));
console.log(top.name);                       // "Bình"
