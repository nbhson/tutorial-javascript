try {
  somethingRisky();
} catch {
  // ES2019+: bỏ qua tên parameter khi không cần dùng
  handleError();
} finally {
  cleanup();
}
