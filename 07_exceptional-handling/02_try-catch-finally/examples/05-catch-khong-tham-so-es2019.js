try {
  riskyOperation();
} catch {
  // bỏ qua tên parameter khi không cần dùng
  handleError();
} finally {
  cleanup();
}
