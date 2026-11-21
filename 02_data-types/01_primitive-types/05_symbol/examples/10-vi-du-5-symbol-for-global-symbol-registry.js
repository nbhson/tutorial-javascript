// Symbol.local — unique, không share
const local1 = Symbol("shared");
const local2 = Symbol("shared");
console.log(local1 === local2); // false

// Symbol.for — global registry, cùng key string = cùng symbol
const global1 = Symbol.for("shared");
const global2 = Symbol.for("shared");
console.log(global1 === global2); // true — cùng symbol trong global registry!

// Useful cho cross-frame hoặc module communication
console.log(Symbol.for("app.version")); // Symbol(app.version)
console.log(Symbol.for("app.version") === Symbol.for("app.version")); // true
