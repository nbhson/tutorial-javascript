try {
  try {
    throw new Error("inner");
  } finally {
    console.log("inner finally"); // chạy trước
  }
} catch (e) {
  console.log("outer catch", e.message); // chạy sau
}
// Kết quả: "inner finally" → "outer catch inner"
