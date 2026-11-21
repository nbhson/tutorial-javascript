// Wrapper function that forwards all arguments
function logger(fn) {
  return function(...args) {
    console.log(`Calling ${fn.name} with`, args);
    const result = fn.apply(this, args); // forward arguments
    console.log(`Result:`, result);
    return result;
  };
}

function add(a, b) { return a + b; }
const loggedAdd = logger(add);
loggedAdd(2, 3);
// "Calling add with" [2, 3]
// "Result:" 5
