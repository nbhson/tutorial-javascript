class Person {
  constructor(name) { this.name = name; }
}
const p = Person("Alice"); // ❌ quên new — this = globalThis
console.log(window.name); // "Alice" — làm bẩn global scope
