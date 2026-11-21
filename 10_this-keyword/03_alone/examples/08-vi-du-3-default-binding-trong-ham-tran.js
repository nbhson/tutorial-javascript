function inspectThis() {
  return this;
}

// Non-strict
console.log(inspectThis() === window); // true (browser)
console.log(inspectThis() === globalThis); // true (mọi nơi)

// Strict
"use strict";
function inspectStrict() {
  return this;
}
console.log(inspectStrict()); // undefined
