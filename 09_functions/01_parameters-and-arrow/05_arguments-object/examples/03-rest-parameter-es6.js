// Rest trong regular function
function sum(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3, 4)); // 10

// Rest trong arrow function
const multiply = (...nums) => nums.reduce((a, b) => a * b, 1);
console.log(multiply(2, 3, 4)); // 24

// Rest kết hợp named parameters
function greet(greeting, ...names) {
  return names.map(name => `${greeting}, ${name}!`);
}
console.log(greet("Hello", "Sơn", "An")); // ["Hello, Sơn!", "Hello, An!"]
