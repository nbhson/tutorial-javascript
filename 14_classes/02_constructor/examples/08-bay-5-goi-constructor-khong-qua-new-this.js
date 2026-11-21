class User {
  constructor(name) { this.name = name; }
}
const u = User("Alice"); // ❌ quên new
console.log(window.name); // "Alice" — làm bẩn global
