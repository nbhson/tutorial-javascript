// Basic logging
console.log("Normal log");
console.warn("Warning message"); // màu vàng trong DevTools
console.error("Error message");  // màu đỏ trong DevTools

// Table display
console.table([{ name: "Sơn", age: 18 }, { name: "An", age: 20 }]);
// ┌─────────┬────────┬──────┐
// │ (index) │ name   │ age  │
// ├─────────┼────────┼──────┤
// │    0    │ "Sơn"  │  18  │
// │    1    │ "An"   │  20  │
// └─────────┴────────┴──────┘

// Timer for performance
console.time("operation");
for (let i = 0; i < 1000000; i++) {}
console.timeEnd("operation"); // "operation: 5.234ms"

// Assert — throw nếu condition false
console.assert(1 + 1 === 2, "Math is broken!"); // không in gì
console.assert(1 + 1 === 3, "Math is broken!"); // throw AssertionError
