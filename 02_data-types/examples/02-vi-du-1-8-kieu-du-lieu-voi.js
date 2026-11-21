// Primitive types
console.log(typeof "text");        // "string"
console.log(typeof 42);            // "number"
console.log(typeof 10n);           // "bigint"
console.log(typeof true);          // "boolean"
console.log(typeof undefined);     // "undefined"
console.log(typeof null);          // "object" ← BUG LỊCH SỬ
console.log(typeof Symbol());      // "symbol"

// Reference types
console.log(typeof {});            // "object"
console.log(typeof []);            // "object" (array vẫn là object)
console.log(typeof function(){});  // "function"
