function sumAll() {
  const args = Array.prototype.slice.call(arguments); // arguments → array
  return args.reduce((a, b) => a + b, 0);
}
console.log(sumAll(1, 2, 3, 4)); // 10
