const obj = {
  valueOf() { return 42; },
  toString() { return "42"; },
};

// Arithmetic → prefer valueOf
console.log(obj + 1);         // 43 — obj.valueOf() = 42, then 42 + 1

// String context → prefer toString
console.log("Result: " + obj); // "Result: 42" — obj.toString() = "42"

// Object without proper conversion
const plainObj = { x: 1 };
console.log(plainObj + 1);    // "1[object Object]" — toString() called
