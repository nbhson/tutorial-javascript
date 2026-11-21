const calculator = {
  base: 10,
  // ❌ Arrow không biết base vì this = global
  add: (n) => this.base + n,
};
calculator.add(5); // NaN (this.base = undefined)
