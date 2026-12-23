try {
  try {
    JSON.parse("{ invalid json }");
  } catch (inner) {
    throw new Error("Failed to parse config", { cause: inner });
  }
} catch (outer) {
  console.log(outer.message); // "Failed to parse config"
  console.log(outer.cause.message); // "Unexpected token i in JSON..."
}
