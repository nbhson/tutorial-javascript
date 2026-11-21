// Implicit: this = obj
const person = {
  name: "Lan",
  greet() { return `Hello, ${this.name}`; }
};
person.greet(); // "Hello, Lan"

// Nếu gán ra biến riêng — mất implicit binding
const fn = person.greet;
fn(); // "Hello, undefined" — this = window/undefined
