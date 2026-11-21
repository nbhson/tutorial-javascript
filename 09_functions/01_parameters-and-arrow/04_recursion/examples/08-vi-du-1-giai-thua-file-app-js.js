// Nội dung app.js trong thư mục
function factorial(n) {
  return n <= 1 ? 1 : n * factorial(n - 1);
}
console.log(factorial(5), factorial(6)); // 120 720

// Trace factorial(4):
// factorial(4) = 4 * factorial(3)
// factorial(3) = 3 * factorial(2)
// factorial(2) = 2 * factorial(1)
// factorial(1) = 1  (base case)
// → 4 * 3 * 2 * 1 = 24
