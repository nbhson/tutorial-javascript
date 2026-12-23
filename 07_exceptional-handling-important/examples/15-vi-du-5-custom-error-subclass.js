class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}

function validateAge(age) {
  if (age < 0) throw new ValidationError("age", "Age cannot be negative");
  if (age > 150) throw new ValidationError("age", "Age too high");
}

try {
  validateAge(-5);
} catch (e) {
  if (e instanceof ValidationError) {
    console.log(`Lỗi tại ${e.field}: ${e.message}`);
  } else {
    throw e; // re-throw lỗi không mong đợi
  }
}
