class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}

function validateUser(user) {
  if (!user.name) throw new ValidationError("name", "Name is required");
  if (user.age < 0) throw new ValidationError("age", "Age cannot be negative");
  return true;
}

try {
  validateUser({ age: -5 });
} catch (e) {
  if (e instanceof ValidationError) {
    console.log(`Field: ${e.field}, Message: ${e.message}`);
    // "Field: age, Message: Age cannot be negative"
  }
}
