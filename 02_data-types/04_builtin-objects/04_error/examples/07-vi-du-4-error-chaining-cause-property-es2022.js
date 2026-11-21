try {
  try {
    JSON.parse(undefined);           // SyntaxError: ...
  } catch (inner) {
    // ES2022: chain error with cause
    throw new Error("Failed to load config", { cause: inner });
  }
} catch (outer) {
  console.log(outer.message);        // "Failed to load config"
  console.log(outer.cause.message);  // "Unexpected token u in JSON at position 0"
}
