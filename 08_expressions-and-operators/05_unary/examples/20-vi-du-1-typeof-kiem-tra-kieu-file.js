// Nội dung app.js trong thư mục
console.log(typeof 123, typeof null); // "number" "object"
// ⚠️ typeof null === "object" là bug lịch sử! Dùng null === null để check null.

console.log(typeof "hello"); // "string"
console.log(typeof true);    // "boolean"
console.log(typeof undefined); // "undefined"
console.log(typeof []);      // "object" ← array là object!
console.log(typeof {});      // "object"
console.log(typeof (() => {})); // "function"
console.log(typeof Symbol());   // "symbol"
console.log(typeof BigInt(1));  // "bigint"
