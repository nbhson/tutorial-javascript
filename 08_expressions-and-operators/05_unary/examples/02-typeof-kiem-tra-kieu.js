typeof 42           // "number"
typeof "hello"      // "string"
typeof true         // "boolean"
typeof undefined    // "undefined"
typeof null         // "object" ← BUG LỊCH SỬ!
typeof {}           // "object"
typeof []           // "object" ← array cũng là object!
typeof (() => {})   // "function"
typeof Symbol()     // "symbol"
typeof BigInt(1)    // "bigint"
