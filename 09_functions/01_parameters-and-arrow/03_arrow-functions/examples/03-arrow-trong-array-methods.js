const numbers = [1, 2, 3];
const doubled = numbers.map(n => n * 2);       // [2, 4, 6]
const evens = numbers.filter(n => n % 2 === 0); // [2]
const sum = numbers.reduce((a, b) => a + b, 0); // 6
