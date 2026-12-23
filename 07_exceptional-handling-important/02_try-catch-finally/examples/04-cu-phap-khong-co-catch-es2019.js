try {
  riskyOperation();
} finally {
  cleanup(); // vẫn chạy dù không có catch
}
