function safeNumber(value, fallback = 0) {
  const num = Number(value);
  // Check if conversion produced NaN — then return fallback
  return Number.isNaN(num) ? fallback : num;
}

function safeInt(value, fallback = 0) {
  const num = parseInt(String(value), 10);
  return Number.isNaN(num) ? fallback : num;
}

console.log(safeNumber("42"));     // 42
console.log(safeNumber("abc"));    // 0 (fallback)
console.log(safeNumber(null));     // 0 (fallback)
console.log(safeInt("10px"));      // 10
console.log(safeInt("invalid"));   // 0 (fallback)
