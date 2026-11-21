// Non-strict: this = window/globalThis
function showContext() {
  console.log("this === window:", this === window); // true trong browser
}
showContext(); // default binding

// Strict mode: this = undefined
"use strict";
function showStrict() {
  console.log(this); // undefined
}
showStrict();
