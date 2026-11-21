// Clamp: giới hạn giá trị trong [min, max]
function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}
console.log(clamp(150, 0, 100));  // 100
console.log(clamp(-10, 0, 100));  // 0
console.log(clamp(50, 0, 100));   // 50

// Format phần trăm
function pct(value, total, decimals = 1) {
  return ((value / total) * 100).toFixed(decimals) + "%";
}
console.log(pct(3, 7));           // "42.9%"

// Khoảng cách Euclidean — hypot an toàn hơn sqrt(x²+y²)
function distance(p1, p2) {
  return Math.hypot(p2.x - p1.x, p2.y - p1.y);
}
console.log(distance({x:0,y:0}, {x:3,y:4})); // 5
