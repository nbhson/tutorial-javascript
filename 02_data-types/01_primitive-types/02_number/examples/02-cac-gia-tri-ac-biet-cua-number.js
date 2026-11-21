console.log(1 / 0);            // Infinity
console.log(-1 / 0);           // -Infinity
console.log(0 / 0);            // NaN
console.log(Number.NaN);       // NaN
console.log(typeof NaN);       // "number" (đặc biệt!)
console.log(NaN === NaN);      // false ← NaN không bằng chính nó!
console.log(Number.isNaN(NaN)); // true — dùng cái này thay vì isNaN()
