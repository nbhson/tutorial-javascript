function example() {
  try {
    return "from try";
  } catch (e) {
    return "from catch";
  } finally {
    console.log("finally block"); // in ra trước khi return
  }
}
console.log(example());
// "finally block"
// "from try"
