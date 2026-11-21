function processUserInput(rawInput) {
  // Bước 1: Kiểm tra truthiness (implicit coercion trong if)
  if (!rawInput) {
    return { error: "Input cannot be empty" };
  }

  // Bước 2: Explicit conversion — trim và chuyển thành number
  const trimmed = String(rawInput).trim();
  const numeric = Number(trimmed);

  // Bước 3: Kiểm tra valid number
  if (Number.isNaN(numeric)) {
    return { error: "Input must be a valid number" };
  }

  // Bước 4: Validate range
  if (!Number.isFinite(numeric)) {
    return { error: "Input must be a finite number" };
  }

  return { value: numeric, raw: trimmed };
}

console.log(processUserInput("  42  "));
// { value: 42, raw: "42" }

console.log(processUserInput("abc"));
// { error: "Input must be a valid number" }

console.log(processUserInput(""));
// { error: "Input cannot be empty" }
