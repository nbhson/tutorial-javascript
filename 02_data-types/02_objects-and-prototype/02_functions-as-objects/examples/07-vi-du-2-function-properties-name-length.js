function greet(name, age) {
  return `Hi ${name}, ${age} years old`;
}

// Function properties — like object properties
console.log(typeof greet);      // "function"
console.log(greet.name);        // "greet" — function name
console.log(greet.length);      // 2 — số formal parameters
console.log(greet.prototype);   // {} — prototype object for constructor

// Anonymous function — name comes from variable
const anonymous = function () {};
console.log(anonymous.name);    // "anonymous"

// Named function expression — name is function name, not variable
const named = function myRealName() {};
console.log(named.name);        // "myRealName"
// myRealName();               // ❌ ReferenceError — name only accessible inside
