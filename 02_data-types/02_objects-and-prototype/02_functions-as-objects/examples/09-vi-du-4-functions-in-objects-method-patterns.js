const calculator = {
  result: 0,

  // Regular method — `this` binds to calculator
  add(num) {
    this.result += num;
    return this; // chaining!
  },

  // ES6 shorthand method
  subtract(num) {
    this.result -= num;
    return this;
  },

  // Property holding function
  multiply: function (num) {
    this.result *= num;
    return this;
  },

  // Arrow method — DANGER: `this` from lexical scope, not object!
  // divide: (num) => { this.result /= num; return this; } // ❌ this ≠ calculator

  reset() {
    this.result = 0;
    return this;
  },
};

// Method chaining — each returns `this`
calculator.reset().add(10).subtract(3).multiply(2);
console.log(calculator.result); // 14
