console.log(typeof "hello");        // "string"
console.log(typeof 42);             // "number"
console.log(typeof 10n);            // "bigint"
console.log(typeof true);           // "boolean"
console.log(typeof undefined);      // "undefined"
console.log(typeof null);           // "object" ← BUG LỊCH SỬ
console.log(typeof Symbol("id"));   // "symbol"
