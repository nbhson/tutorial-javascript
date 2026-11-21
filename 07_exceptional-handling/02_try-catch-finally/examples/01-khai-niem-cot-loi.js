try {
  riskyOperation(); // code có thể ném lỗi
} catch (error) {
  handleError(error); // chạy nếu có lỗi
} finally {
  cleanup(); // luôn chạy, thường để dọn dẹp
}
