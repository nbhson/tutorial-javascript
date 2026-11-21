function getTypeSafe(value) {
  const type = typeof value;
  if (type === "object") {
    if (value === null) return "null";
    if (Array.isArray(value)) return "array";
    return "object";
  }
  return type;
}

console.log(getTypeSafe(null));     // "null"
console.log(getTypeSafe([]));       // "array"
console.log(getTypeSafe({}));       // "object"
console.log(getTypeSafe(42));       // "number"
console.log(getTypeSafe("hi"));     // "string"
