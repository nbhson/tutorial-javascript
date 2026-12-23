"use strict";

// 1. Gán biến chưa khai báo — TypeError
try {
  x = 100;
} catch (e) {
  console.log(e.message); // "x is not defined"
}

// 2. Delete biến — TypeError
let v = 10;
try {
  delete v;
} catch (e) {
  console.log(e.message); // "Cannot delete variable 'v'"
}

// 3. Octal literal — SyntaxError
// let octal = 010; // SyntaxError

// 4. Duplicate parameters — SyntaxError
// function sum(a, a) {} // SyntaxError

// 5. with statement — SyntaxError
// with (Math) { log(1); } // SyntaxError

// 6. delete on non-configurable — TypeError
const frozen = Object.freeze({ a: 1 });
try {
  delete frozen.a;
} catch (e) {
  console.log(e.message); // "Cannot delete property 'a' of..."
}
