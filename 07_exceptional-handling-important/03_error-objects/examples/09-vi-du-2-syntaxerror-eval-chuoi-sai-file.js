try {
  eval("a b"); // chuỗi không phải cú pháp hợp lệ
} catch (e) {
  console.log(e.name); // "SyntaxError"
  console.log(e.message); // "Unexpected identifier"
}
