function greet(name) { return `Hi, ${name}`; }
console.log(typeof greet);         // "function" (special typeof!)
console.log(greet instanceof Function); // true
console.log(greet.name);           // "greet"
console.log(greet.length);         // 1 — số parameters
console.log(typeof greet === "function" && typeof greet === "object");
// false — typeof function trả "function", không phải "object" (spec special case)
