const numbers = [1, 2, 3, 4, 5];

// ✅ Arrow không cần this — perfect cho array methods
const doubled = numbers.map(n => n * 2);          // [2, 4, 6, 8, 10]
const evens = numbers.filter(n => n % 2 === 0);   // [2, 4]
const sum = numbers.reduce((acc, n) => acc + n);   // 15
