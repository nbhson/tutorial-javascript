function greet() {
  return `Hello, ${this.name}!`;
}
greet.apply("string"); // "Hello, string!" — primitive auto-boxed
greet.apply(null);     // "Hello, undefined!" (non-strict) hoặc throw (strict)
