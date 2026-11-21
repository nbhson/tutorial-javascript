function Person(name) {
  this.name = name;
}

// ĐẶT METHOD LÊN PROTOTYPE — dùng chung cho mọi instance
Person.prototype.greet = function () {
  return `Hello, I'm ${this.name}`;
};

const p1 = new Person("Sơn");
const p2 = new Person("Nam");

console.log(p1.greet());         // "Hello, I'm Sơn"
console.log(p1.greet === p2.greet); // true — CÙNG một function object!
