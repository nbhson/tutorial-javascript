"use strict";

// ✅ Allowed in strict mode
const a = 1;
const b = "hello";
const c = { x: 1 };
const d = [1, 2, 3];
function e() { return 42; }
class F {}

// ❌ Forbidden in strict mode
try {
  NaN = 5; // TypeError: Cannot assign to read only property 'NaN'
} catch (e) { console.log("NaN:", e.message); }

try {
  Infinity = 5; // TypeError
} catch (e) { console.log("Infinity:", e.message); }

try {
  let obj = { get x() {} , set x(_) {} };
  // Duplicate property names in object literal — allowed in strict? No, different behavior
} catch (e) { console.log("Object:", e.message); }

// ✅ Strict mode makes code more predictable
console.log(typeof undefined); // "undefined"
console.log(typeof NaN);       // "nan"
console.log(typeof Infinity);  // "infinity"
