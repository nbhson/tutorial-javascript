// var: function-scoped, hoisted về undefined
var old = "ES5 style";
console.log(typeof old); // "string"

// let / const: block-scoped, có TDZ
let modern = "ES6+";
const CONSTANT = 42;
// CONSTANT = 10; // TypeError: Assignment to constant variable
