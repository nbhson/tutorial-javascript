// Regular IIFE
(const function() { return 42; })();

// Arrow IIFE
((a, b) => a + b)(1, 2); // 3
(() => "hello")();        // "hello"

// Arrow IIFE với params
const result = ((x) => x * x)(5); // 25
console.log(result);
