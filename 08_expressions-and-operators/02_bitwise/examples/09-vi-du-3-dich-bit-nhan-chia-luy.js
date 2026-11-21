// Dịch trái = nhân 2
console.log(5 << 1); // 10  (5 × 2)
console.log(5 << 2); // 20  (5 × 4)
console.log(5 << 3); // 40  (5 × 8)

// Dịch phải = chia 2, làm tròn xuống
console.log(10 >> 1); // 5   (10 ÷ 2)
console.log(10 >> 2); // 2   (10 ÷ 4)
console.log(10 >> 3); // 1   (10 ÷ 8)

// Dịch phải có dấu giữ sign
console.log(-10 >> 1); // -5
console.log(-10 >> 2); // -3

// Dịch phải không dấu — luôn dương
console.log(-1 >>> 0); // 4294967295
console.log(-10 >>> 1); // 2147483643
