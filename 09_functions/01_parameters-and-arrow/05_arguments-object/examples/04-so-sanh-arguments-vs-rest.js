// Arguments — array-like, only in regular functions
function withArgs() {
  console.log(typeof arguments);   // "object"
  console.log(arguments instanceof Array); // false
  console.log(Array.isArray(arguments));   // false
}

// Rest — real array, works everywhere
const withRest = (...args) => {
  console.log(typeof args);        // "object"
  console.log(args instanceof Array); // true
  console.log(Array.isArray(args));    // true
};
