// Math là object, KHÔNG có constructor
// new Math(); // ❌ TypeError: Do not construct Math

console.log(Math.PI);              // 3.141592653589793
console.log(Math.E);               // 2.718281828459045
console.log(Math.sqrt(144));       // 12
console.log(Math.pow(2, 10));      // 1024
console.log(2 ** 10);              // 1024  — ES7 exponentiation
console.log(Math.random());        // 0 ≤ r < 1
console.log(Math.round(3.6));      // 4
console.log(Math.ceil(3.1));       // 4
console.log(Math.floor(3.9));      // 3
console.log(Math.abs(-15.41));     // 15.41
console.log(Math.max(1, 5, 3));    // 5
console.log(Math.min(...[8, 3, 5])); // 3  — spread array
