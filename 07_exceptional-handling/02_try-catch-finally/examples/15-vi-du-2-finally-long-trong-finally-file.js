try {
  try {
    throw new Error("inner");
  } finally {
    console.log("inner finally");  // chạy trước — finally luôn chạy
  }
} catch (e) {
  console.log("outer catch");      // chạy sau — lỗi inner được nổi lên
}
// Kết quả: "inner finally" → "outer catch"
