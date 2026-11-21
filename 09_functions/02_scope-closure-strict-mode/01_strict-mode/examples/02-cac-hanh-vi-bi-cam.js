"use strict";

// ❌ Gán biến chưa khai báo
x = 100; // TypeError

// ❌ Delete biến
let v = 10;
delete v; // TypeError

// ❌ Octal literal
let octal = 010; // SyntaxError

// ❌ Duplicate parameters
function sum(a, a) {} // SyntaxError

// ❌ with statement
with (Math) { log(1); } // SyntaxError

// ❌ delete on non-configurable property
const obj = Object.freeze({ a: 1 });
delete obj.a; // TypeError
