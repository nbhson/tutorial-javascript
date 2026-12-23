try {
  processData(input);
} catch (e) {
  if (e instanceof TypeError) {
    console.error("Sai kiểu dữ liệu:", e.message);
  } else if (e instanceof RangeError) {
    console.error("Giá trị ngoài phạm vi:", e.message);
  } else if (e instanceof SyntaxError) {
    console.error("Lỗi cú pháp:", e.message);
  } else {
    throw e; // re-throw lỗi không biết cách xử lý
  }
} finally {
  console.log("Processing attempt finished");
}
