try {
  // Code có thể ném lỗi
  riskyOperation();
} catch (error) {
  // Chạy khi có lỗi trong try
  console.error(error.message);
} finally {
  // Luôn chạy — thành công hay thất bại
  cleanup();
}
