const obj = {
  foo() { this.bar(); }, // method shorthand
  bar() { console.log("bar"); }
};
obj.foo(); // "bar" ✓

// Nhưng nếu gọi trước khi định nghĩa:
// const obj = { foo() { this.bar(); } };
// obj.foo(); // TypeError: this.bar is not a function
