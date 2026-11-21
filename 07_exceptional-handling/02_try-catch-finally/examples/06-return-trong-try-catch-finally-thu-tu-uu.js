function example() {
  try {
    return "from try";
  } catch (e) {
    return "from catch";
  } finally {
    console.log("from finally"); // vẫn chạy trước khi return
    // return "from finally";   // nếu có return ở đây → override tất cả
  }
}
console.log(example());
// "from finally"
// "from try"
