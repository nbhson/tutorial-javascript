function divide(a, b = 1) {
  if (b === 0) throw new Error("Cannot divide by zero");
  return a / b;
}
console.log(divide(10));     // 10  — b default = 1
console.log(divide(10, 2));  // 5
console.log(divide(10, 0));  // throws Error

// ✅ Better: undefined check instead of default
function divideSafe(a, b) {
  if (b === undefined) throw new Error("b is required");
  if (b === 0) throw new Error("Cannot divide by zero");
  return a / b;
}
