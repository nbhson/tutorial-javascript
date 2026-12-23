// Generic Error
new Error("message")

// Typed Errors
new TypeError("wrong type")
new ReferenceError("variable not defined")
new SyntaxError("unexpected token")
new RangeError("out of range")
new URIError("malformed URI")

// Custom Error subclass
class AppError extends Error {
  constructor(message, code) {
    super(message);
    this.name = "AppError";
    this.code = code;
  }
}
