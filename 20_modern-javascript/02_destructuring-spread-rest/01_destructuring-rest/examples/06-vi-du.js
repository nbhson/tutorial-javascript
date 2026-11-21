// Array destructuring
const point = [10, 20];
const [x, y] = point;
console.log(x, y); // 10 20

// Skip elements
const [first, , third] = [1, 2, 3];
console.log(first, third); // 1 3

// Default values
const [a = 10, b = 20] = [null, null];
console.log(a, b); // 10 20 (null triggers default)

// Object destructuring
const user = { id: 1, name: "A", profile: { bio: "Dev" } };
const { name, profile: { bio } } = user;
console.log(name, bio); // A Dev

// Rename + default
const { name: userName, age: userAge = 0 } = user;

// Rest
const { role = "guest", ...rest } = user;
// role="guest", rest={id:1, name:"A", profile:{...}}

// Function parameters
function greet({ name, age = 0 } = {}) {
  return `Hello ${name}, age ${age}`;
}
greet({ name: "A" }); // "Hello A, age 0"

// Swap
[a, b] = [b, a];
