try {
  riskyOperation();
} catch {
  // Không cần (e) vì không dùng error object
  handleError();
} finally {
  cleanup();
}
