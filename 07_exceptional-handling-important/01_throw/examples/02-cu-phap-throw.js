throw expression;
// expression có thể là:
throw new Error("message");          // Error object (recommended)
throw new TypeError("wrong type");   // Specific error type
throw "string message";              // String (avoid in production)
throw { code: 400, message: "Bad" }; // Object (avoid)
throw 42;                            // Number (avoid)
