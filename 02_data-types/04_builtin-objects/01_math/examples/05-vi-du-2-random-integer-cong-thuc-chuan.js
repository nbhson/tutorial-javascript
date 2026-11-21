function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Xúc xắc: [1, 6]
for (let i = 0; i < 5; i++) console.log(randomInt(1, 6));

// Kiểm chứng bounds: chạy 10000 lần luôn trong [10, 20]
let ok = true;
for (let i = 0; i < 10000; i++) {
  const r = randomInt(10, 20);
  if (r < 10 || r > 20) ok = false;
}
console.log("All in [10,20]:", ok); // true

// Chọn phần tử ngẫu nhiên từ mảng
const fruits = ["🍎", "🍌", "🍇", "🍊"];
const pick = fruits[randomInt(0, fruits.length - 1)];
console.log("Fruit:", pick);
