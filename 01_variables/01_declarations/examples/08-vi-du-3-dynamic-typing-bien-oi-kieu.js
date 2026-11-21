let mixed = "chuỗi ban đầu";
console.log(typeof mixed);   // "string"

mixed = 42;
console.log(typeof mixed);   // "number"

mixed = true;
console.log(typeof mixed);   // "boolean"

mixed = null;
console.log(typeof mixed);   // "object" — typeof null === "object" (bug lịch sử)

mixed = undefined;
console.log(typeof mixed);   // "undefined"
