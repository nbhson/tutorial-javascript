// Shorthand property
const name = "Nguyễn";
const age = 25;
const user = { name, age }; // thay vì { name: name, age: age }

// Shorthand method
const calculator = {
  add(a, b) { return a + b; },
  multiply(a, b) { return a * b; },
  summary() { return `${this.a} + ${this.b} = ${this.add(this.a, this.b)}`; }
};

// Computed property name
const suffix = "Id";
const obj = {
  [`user${suffix}`]: 42,
  [`isActive`]: true
};
// { userId: 42, isActive: true }

// Dynamic keys trong loop
const dynamic = {};
["a", "b", "c"].forEach(k => { dynamic[k] = k.toUpperCase(); });
// { a: "A", b: "B", c: "C" }
