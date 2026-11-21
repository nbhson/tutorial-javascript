function validateAge(age) {
  if (typeof age !== "number") throw new TypeError("Age must be a number");
  if (age < 0) throw new RangeError("Age cannot be negative");
  if (age > 150) throw new RangeError("Age seems unrealistic");
  return true;
}

try {
  validateAge(-5);
} catch (e) {
  console.log(`${e.name}: ${e.message}`); // "RangeError: Age cannot be negative"
}
