const userInput = "C++ (2025)";
const re = new RegExp(RegExp.escape(userInput)); // escape toàn bộ syntax chars
console.log(re.test("C++ (2026)")); // false — match literal chính xác
