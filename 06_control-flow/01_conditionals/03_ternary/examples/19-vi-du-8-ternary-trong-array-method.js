const scores = [55, 72, 91, 48, 85];

// Lọc và phân loại
const labels = scores.map((s) => (s >= 60 ? "Đậu" : "Rớt"));
console.log(labels); // ["Rớt", "Đậu", "Đậu", "Rớt", "Đậu"]

// Tính tổng điểm đậu
const totalPass = scores.filter((s) => s >= 60).reduce((a, b) => a + b, 0);
console.log(totalPass); // 248
