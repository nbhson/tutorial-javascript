function checkType(val) {
  if (val === null) return "null";
  if (Array.isArray(val)) return "array";
  if (typeof val === "bigint") return "bigint";
  if (typeof val === "symbol") return "symbol";
  return typeof val;
}

console.log(checkType(null));       // "null"
console.log(checkType([1, 2]));     // "array"
console.log(checkType(10n));        // "bigint"
console.log(checkType(Symbol()));   // "symbol"
console.log(checkType("hi"));       // "string"
