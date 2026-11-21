// Arrow IIFE — lưu ý: không có arguments riêng
const result = (() => {
  const secret = 42;
  return secret;
})();
console.log(result); // 42

// Arrow IIFE với params
const greet = ((name) => `Hello, ${name}!`)("Sơn");
console.log(greet); // "Hello, Sơn!"

// ❌ Arrow IIFE không có this binding — cẩn thận
const obj = {
  value: 10,
  // ❌ Arrow IIFE — this không trỏ obj
  // getValue: (() => this.value)(),
  // ✅ Function expression IIFE — this trỏ obj
  getValue() {
    return (function() { return this.value; }).call(this);
  }
};
console.log(obj.getValue()); // 10
