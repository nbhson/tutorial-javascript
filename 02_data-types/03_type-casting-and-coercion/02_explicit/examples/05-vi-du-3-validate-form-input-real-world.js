function parseAge(input) {
  // Bước 1: Check nullish
  if (input == null) return null;

  // Bước 2: Trim và convert to number
  const num = Number(String(input).trim());

  // Bước 3: Check valid number
  if (Number.isNaN(num)) return null;

  // Bước 4: Check integer and range
  if (!Number.isInteger(num)) return null;
  if (num < 0 || num > 150) return null;

  return num;
}

console.log(parseAge("25"));       // 25 ✓
console.log(parseAge("  30  "));   // 30 ✓
console.log(parseAge("abc"));      // null — invalid
console.log(parseAge(null));       // null — nullish
console.log(parseAge("25.5"));     // null — not integer
console.log(parseAge("-5"));       // null — out of range
