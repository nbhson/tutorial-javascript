const numbers = [3, 7, 1, 9, 4];
console.log(Math.max.apply(null, numbers)); // 9
// Tương đương: numbers.reduce((a, b) => Math.max(a, b))
