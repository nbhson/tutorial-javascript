function div(a, b) {
  if (b === 0) throw new Error("divide by zero"); // ném lỗi khi mẫu số = 0
  return a / b;
}

try {
  div(1, 0); // gọi hàm có thể ném lỗi
} catch (e) {
  console.log(e.message); // "divide by zero" — bắt và xử lý
}
