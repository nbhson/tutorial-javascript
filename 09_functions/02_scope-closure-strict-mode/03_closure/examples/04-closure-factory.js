function createValidator(rules) {
  return function(value) {
    for (const rule of rules) {
      if (!rule(value)) {
        return false;
      }
    }
    return true;
  };
}
const isPositiveAndEven = createValidator([
  v => v > 0,
  v => v % 2 === 0
]);
console.log(isPositiveAndEven(4)); // true
console.log(isPositiveAndEven(-2)); // false
