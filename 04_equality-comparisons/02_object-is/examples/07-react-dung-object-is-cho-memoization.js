// React internal:
function is(x, y) {
  if (x === y) return x !== 0 || 1 / x === 1 / y;
  return x !== x && y !== y; // NaN check
}

// Equivalent to Object.is in modern JS
