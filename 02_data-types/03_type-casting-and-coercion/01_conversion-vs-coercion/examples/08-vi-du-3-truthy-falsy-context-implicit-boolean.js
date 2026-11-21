// if (...) automatically coerces to boolean
if ("") console.log("truthy"); else console.log("falsy empty string");
// → "falsy empty string"

if ([]) console.log("truthy"); else console.log("falsy");
// → "truthy" (mảng rỗng vẫn truthy!)

if ({}) console.log("truthy"); else console.log("falsy");
// → "truthy" (object rỗng vẫn truthy!)

if (0) console.log("truthy"); else console.log("falsy zero");
// → "falsy zero"

// Logical operators
console.log("hello" || "world");       // "hello" — first truthy short-circuits
console.log("" || "world");            // "world" — "" is falsy, returns second
console.log("hello" && "world");       // "world" — first truthy, returns second
console.log("" && "world");            // "" — first falsy, short-circuits
console.log(!undefined);               // true   — ! coerces to boolean, then negates
