function greet() {
  return `Hello, ${this.toUpperCase()}!`;
}
// Primitive được auto-box thành object
console.log(greet.call("world")); // "Hello, WORLD!"
console.log(greet.call(42));      // "Hello, 42!" (42 → Number {42})
