// Cú pháp
function fn(param1, param2 = defaultValue) {
  // param2 sẽ là defaultValue nếu không truyền hoặc truyền undefined
}

// Multiple defaults
function createUser(name, role = "user", active = true) {
  return { name, role, active };
}

// Default từ expression
function randomInRange(min = 0, max = Math.random() * 10) {
  return max;
}

// Default từ function call
function getCurrentDate(defaultDate = new Date()) {
  return defaultDate;
}
