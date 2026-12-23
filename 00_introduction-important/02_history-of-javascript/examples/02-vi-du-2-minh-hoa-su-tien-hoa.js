// ES5: forEach với function expression
[1, 2, 3].forEach(function(n) {
  console.log(n);
});

// ES6: arrow function + map
const doubled = [1, 2, 3].map(n => n * 2);

// ES2016: includes (thay indexOf > -1)
console.log([1, 2, 3].includes(2)); // true

// ES2019: flat + flatMap
const nested = [1, [2, [3, 4]]];
console.log(nested.flat(2)); // [1, 2, 3, 4]
