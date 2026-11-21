function logAll() {
  console.log(arguments);           // { '0': 'a', '1': 'b', '2': 'c', length: 3 }
  console.log(arguments.length);    // 3

  // Iterate with for...of
  for (const arg of arguments) {
    console.log(arg);               // a, b, c
  }

  // Convert to real array
  const argsArray = Array.from(arguments);
  console.log(argsArray.map(x => x.toUpperCase())); // ["A", "B", "C"]
}
logAll('a', 'b', 'c');

// Modern: rest parameter thay thế arguments
function logAllRest(...args) {
  console.log(args.map(x => x.toUpperCase())); // ["A", "B", "C"] — args is real Array!
}
logAllRest('a', 'b', 'c');
