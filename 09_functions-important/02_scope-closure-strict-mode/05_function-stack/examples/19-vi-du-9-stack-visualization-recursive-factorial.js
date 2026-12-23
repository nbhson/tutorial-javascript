function factorial(n) {
  if (n <= 1) return 1;           // base case
  return n * factorial(n - 1);    // recursive case
}
// factorial(3) call stack visualization:
// factorial(3) → push
//   factorial(2) → push
//     factorial(1) → push → return 1 → pop
//   return 2 * 1 = 2 → pop
// return 3 * 2 = 6 → pop
// Result: 6
console.log(factorial(3)); // 6
