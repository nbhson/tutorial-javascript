// Sai số IEEE-754
console.log(0.1 + 0.2);            // 0.30000000000000004 !== 0.3
console.log(0.1 + 0.2 === 0.3);    // false — so sánh trực tiếp sai!

// Cách so sánh an toàn: dùng epsilon
function nearEqual(a, b, epsilon = Number.EPSILON) {
  return Math.abs(a - b) < epsilon;
}
console.log(nearEqual(0.1 + 0.2, 0.3)); // true — so sánh với epsilon

// Với tiền tệ: dùng integer cents thay decimal dollars
const price1 = 1.99;
const price2 = 2.99;
console.log((price1 + price2).toFixed(2)); // "4.98" — hiển thị OK
console.log(price1 + price2 === 4.98);     // false — so sánh float sai
// Giải pháp: làm việc với cents
const cents1 = 199;
const cents2 = 299;
console.log((cents1 + cents2) / 100);      // 4.98 — chính xác
