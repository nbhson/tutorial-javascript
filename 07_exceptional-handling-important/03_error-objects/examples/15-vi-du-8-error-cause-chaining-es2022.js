try {
  try {
    JSON.parse("{ invalid }");
  } catch (inner) {
    throw new Error("Config parsing failed", { cause: inner });
  }
} catch (outer) {
  console.log(outer.message);       // "Config parsing failed"
  console.log(outer.cause.message); // "Unexpected token i in JSON..."
}
