// Basic IIFE
(function() {
  const privateVar = 42;
  console.log(privateVar); // 42
})();

// IIFE với params
(function(greeting) {
  console.log(greeting, "world"); // "hello world"
})("hello");

// IIFE trả về object (module pattern)
const module = (function() {
  let count = 0;
  return {
    increment: () => ++count,
    getCount: () => count
  };
})();
