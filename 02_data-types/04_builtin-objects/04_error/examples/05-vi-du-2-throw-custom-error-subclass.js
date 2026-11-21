// Define custom error class (ES6 class syntax)
class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.name = "ValidationError";
    this.field = field;        // property bổ sung
  }
}

class AuthenticationError extends Error {
  constructor(reason) {
    super(reason);
    this.name = "AuthenticationError";
    this.reason = reason;
  }
}

// Usage
function loginUser(username, password) {
  if (!username || !password) {
    throw new ValidationError("credentials", "Username and password required");
  }
  if (password.length < 8) {
    throw new ValidationError("password", "Password must be at least 8 characters");
  }
  return { user: username, loggedIn: true };
}

try {
  loginUser("", "short");
} catch (e) {
  if (e instanceof ValidationError) {
    console.log(`Field ${e.field}: ${e.message}`);
  } else {
    console.error("Login failed:", e.message);
  }
}
