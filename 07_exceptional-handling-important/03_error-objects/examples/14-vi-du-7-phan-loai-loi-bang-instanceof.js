function processInput(input) {
  try {
    const num = Number(input);
    if (isNaN(num)) throw new TypeError("Input cannot be converted to number");
    if (num < 0) throw new RangeError("Number must be non-negative");
    return Math.sqrt(num);
  } catch (e) {
    if (e instanceof TypeError) {
      console.log("TypeError handled:", e.message);
      return null;
    }
    if (e instanceof RangeError) {
      console.log("RangeError handled:", e.message);
      return 0;
    }
    throw e; // re-throw lỗi không biết xử lý
  }
}
