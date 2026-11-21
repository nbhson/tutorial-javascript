// Arguments object — array-like, only in regular functions
function sum1() {
  let total = 0;
  for (let i = 0; i < arguments.length; i++) {
    total += arguments[i];
  }
  return total;
}
console.log(sum1(1, 2, 3)); // 6

// Rest parameter — real array, works in arrow
const sum2 = (...nums) => nums.reduce((a, b) => a + b, 0);
console.log(sum2(1, 2, 3)); // 6

// Rest có thể kết hợp với named params
function foo(first, ...rest) {
  console.log(first, rest); // 1 [2, 3]
}
foo(1, 2, 3);
