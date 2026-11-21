// Non-strict: this = window
function nonStrictFn() {
  return this;
}
console.log(nonStrictFn() === window); // true

// Strict: this = undefined
"use strict";
function strictFn() {
  return this;
}
console.log(strictFn()); // undefined
console.log(strictFn() === undefined); // true
