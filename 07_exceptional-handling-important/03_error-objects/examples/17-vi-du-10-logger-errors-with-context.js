function logError(error, context = "") {
  console.error(`[${context}] ${error.name}: ${error.message}`);
  console.error("Stack:", error.stack);
}

try {
  fetchData("/api/users");
} catch (e) {
  logError(e, "fetchData");
  // "[fetchData] TypeError: Failed to fetch"
  // "Stack: TypeError: Failed to fetch..."
}
