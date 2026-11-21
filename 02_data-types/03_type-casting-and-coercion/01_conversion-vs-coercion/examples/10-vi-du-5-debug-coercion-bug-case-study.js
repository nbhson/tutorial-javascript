// Bug report: form returns NaN even when user enters "42"
function calculateTotal(price, quantity) {
  const total = price * quantity;  // implicit coercion happens here
  return total;
}

// Scenario 1: Both strings — works (coerced to numbers)
console.log(calculateTotal("10", "5"));   // 50 ✓

// Scenario 2: One string, one NaN — fails silently
console.log(calculateTotal("10", NaN));    // NaN ✗

// Scenario 3: String with non-numeric — fails silently
console.log(calculateTotal("10", "abc"));  // NaN ✗

// Fix: explicit conversion + validation
function calculateTotalFixed(price, quantity) {
  const p = Number(price);
  const q = Number(quantity);

  if (Number.isNaN(p) || Number.isNaN(q)) {
    throw new Error(`Invalid inputs: price=${price}, qty=${quantity}`);
  }
  return p * q;
}

console.log(calculateTotalFixed("10", "5"));     // 50 ✓
console.log(calculateTotalFixed("10", "abc"));   // throws Error ✓
