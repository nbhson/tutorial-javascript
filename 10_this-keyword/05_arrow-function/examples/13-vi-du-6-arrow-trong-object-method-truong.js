const calculator = {
  base: 10,
  operations: [
    { name: "square", fn: x => x * x },
    { name: "double", fn: x => x * 2 }
  ],
  run(opIndex, value) {
    return this.operations[opIndex].fn(value);
  }
};
console.log(calculator.run(0, 5)); // 25 (square)
console.log(calculator.run(1, 5)); // 10 (double)
