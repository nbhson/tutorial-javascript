const numbers = [3, 7, 1, 9, 4];
// Math.max không nhận array — phải spread hoặc dùng apply
console.log(Math.max.call(null, ...numbers)); // 9 ✅ (spread)
console.log(Math.max.apply(null, numbers));   // 9 ✅ (apply)
