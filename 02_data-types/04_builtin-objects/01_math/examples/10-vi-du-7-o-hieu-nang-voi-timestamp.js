const start = performance.now();     // độ chính xác sub-ms

// Đoán thuật cần test
let sum = 0;
for (let i = 0; i < 1e7; i++) sum += Math.sqrt(i);

const elapsed = performance.now() - start;
console.log(`10M sqrt: ${elapsed.toFixed(2)}ms`);
