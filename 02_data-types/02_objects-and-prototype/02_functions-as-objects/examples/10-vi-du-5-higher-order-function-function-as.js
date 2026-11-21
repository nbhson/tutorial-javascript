// Takes a function as parameter and returns a new function
function once(fn) {
  let called = false;
  let result;
  return function (...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result; // cached first call result
  };
}

let initialize = 0;
const initOnce = once(() => {
  initialize++;
  return `initialized ${initialize} times`;
});

console.log(initOnce()); // "initialized 1 times"
console.log(initOnce()); // "initialized 1 times" — only runs once!
console.log(initOnce()); // "initialized 1 times"
