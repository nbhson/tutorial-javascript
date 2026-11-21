class AppError extends Error {
  constructor(message, code) {
    super(message);
    this.code = code;
    this.name = this.constructor.name;
  }
}

class NotFoundError extends AppError {
  constructor(resource) {
    super(`${resource} not found`, 404);
  }
}

class ValidationError extends AppError {
  constructor(field, message) {
    super(`Validation failed for ${field}: ${message}`, 400);
    this.field = field;
  }
}

try {
  throw new NotFoundError("User");
} catch (err) {
  console.log(err.name);    // "NotFoundError"
  console.log(err.code);    // 404
  console.log(err.message); // "User not found"
}
