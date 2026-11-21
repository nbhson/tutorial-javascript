function divide(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError(`Expected numbers, got ${typeof a} and ${typeof b}`);
  }
  if (b === 0) {
    throw new RangeError("Division by zero");
  }
  return a / b;
}

// Or use optional chaining + guard
function safeDivide(a, b) {
  if (typeof a !== "number" || typeof b !== "number" || b === 0) return null;
  return a / b;
}
