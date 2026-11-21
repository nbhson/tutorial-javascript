function validate(...required) {
  return function(fn) {
    return function(...args) {
      for (let i = 0; i < required.length; i++) {
        if (args[i] === undefined) {
          throw new Error(`Missing required argument: ${required[i]}`);
        }
      }
      return fn.apply(this, args);
    };
  };
}

// Usage
const safeAdd = validate("a", "b")((a, b) => a + b);
console.log(safeAdd(2, 3)); // 5
console.log(safeAdd(2));    // throws Error: Missing required argument: b
