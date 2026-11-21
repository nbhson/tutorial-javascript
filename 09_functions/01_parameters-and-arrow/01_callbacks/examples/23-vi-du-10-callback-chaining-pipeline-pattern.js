function pipe(value, ...fns) {
  return fns.reduce((acc, fn) => fn(acc), value);
}
const result = pipe(
  [1, 2, 3, 4, 5],
  arr => arr.filter(x => x > 2),  // [3, 4, 5]
  arr => arr.map(x => x * 2),      // [6, 8, 10]
  arr => arr.reduce((a, b) => a + b, 0) // 24
);
console.log(result); // 24
