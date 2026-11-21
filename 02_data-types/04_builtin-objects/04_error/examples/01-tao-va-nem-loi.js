// Error constructor: Error(message)
throw new Error("Something went wrong");

// Specific subclasses (tự gán `name` property đúng)
throw new TypeError("Expected a number, got string");
throw new RangeError("Value out of range: " + value);
throw new ReferenceError("Variable is not defined");
throw new SyntaxError("Unexpected token '}'");
