// Hàm sinh số nguyên ngẫu nhiên trong [min, max]
function randomInt(min, max) {
  // Math.random() → [0, 1)
  // * (max - min + 1) → [0, max-min+1)
  // Math.floor() → [0, max-min]
  // + min → [min, max]
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log(randomInt(1, 100));  // số ngẫu nhiên từ 1 đến 100
console.log(randomInt(-10, 10)); // số ngẫu nhiên từ -10 đến 10

// Xác thực: chạy 1000 lần, tất cả phải trong range
let allInRange = true;
for (let i = 0; i < 1000; i++) {
  const r = randomInt(1, 10);
  if (r < 1 || r > 10) allInRange = false;
}
console.log('All in range:', allInRange); // true
