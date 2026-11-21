function Person(name) {
  this.name = name; // gán vào globalThis nếu không có new
}

const p = Person("Alice"); // ❌ quên new
console.log(window.name);  // "Alice" — ôi trời, đã làm bẩn global scope!
