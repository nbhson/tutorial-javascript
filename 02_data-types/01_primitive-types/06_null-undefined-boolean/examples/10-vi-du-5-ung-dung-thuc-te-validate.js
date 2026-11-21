function validateUser(input) {
  // Kiểm tra input có giá trị (không null/undefined/empty)
  if (input == null || input === "") {
    throw new Error("Input không được để trống");
  }

  // Chuyển về string, trim
  const name = String(input).trim();

  // Kiểm tra truthy
  if (!name) {
    throw new Error("Tên không hợp lệ");
  }

  return name;
}

console.log(validateUser("  Sơn  "));   // "Sơn"
// validateUser(null);                  // Error
// validateUser("");                    // Error
