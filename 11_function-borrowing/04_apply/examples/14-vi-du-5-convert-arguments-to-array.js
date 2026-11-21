function convertArgs() {
  // arguments là array-like
  const argsArray = Array.prototype.slice.apply(arguments);
  return argsArray.map(x => x * 2);
}
console.log(convertArgs(1, 2, 3)); // [2, 4, 6]

// Cách hiện đại
function convertArgsModern(...args) {
  return args.map(x => x * 2);
}
