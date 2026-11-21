"use strict";

// ❌ Gán biến chưa khai báo
// x = 100; // TypeError: assignment to undeclared variable

// ❌ delete biến
// let v = 10; delete v; // TypeError

// ❌ Octal literal
// let octal = 010; // SyntaxError

// ❌ Duplicate parameter names
// function sum(a, a) {} // SyntaxError

// ❌ this trong function gọi trực tiếp = undefined
function test() { console.log(this); }
test(); // undefined (không phải window)
