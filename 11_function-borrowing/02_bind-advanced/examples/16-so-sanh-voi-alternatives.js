// Alternative: arrow wrapper
const add5 = (b) => calculator("add", 5, b);

// Alternative: curry helper
function curry(fn) {
  return function curried(...args) {
    return args.length >= fn.length ? fn(...args) : (...more) => curried(...args, ...more);
  };
}
