// Regular function with rest
function sumAll(...nums) {
  return nums.reduce((acc, n) => acc + n, 0);
}
console.log(sumAll(1, 2, 3, 4)); // 10

// Arrow with rest
const product = (...nums) => nums.reduce((a, b) => a * b, 1);
console.log(product(2, 3, 4)); // 24

// Mixed: named params + rest
function describe(type, ...items) {
  return `Type: ${type}, Items: ${items.join(", ")}`;
}
console.log(describe("fruit", "apple", "banana"));
// "Type: fruit, Items: apple, banana"
