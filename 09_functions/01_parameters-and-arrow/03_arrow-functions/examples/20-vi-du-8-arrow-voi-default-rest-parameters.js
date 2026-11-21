// Default parameters
const greet = (name = "Guest", greeting = "Xin chào") =>
  `${greeting}, ${name}!`;
console.log(greet());              // "Xin chào, Guest!"
console.log(greet("Sơn"));         // "Xin chào, Sơn!"
console.log(greet("Sơn", "Hello")); // "Hello, Sơn!"

// Rest parameters
const sum = (...nums) => nums.reduce((a, b) => a + b, 0);
console.log(sum(1, 2, 3, 4)); // 10

// Kết hợp default + rest
const partition = (prefix, ...items) =>
  items.map(item => `${prefix}_${item}`);
console.log(partition("user", "admin", "guest")); // ["user_admin", "user_guest"]
