const person = {
  greet() { return `Hello, I'm ${this.name}`; }
};

const user1 = { name: "Alice" };
const user2 = { name: "Bob" };

const sayHello = person.greet.bind;
console.log(sayHello(user1)); // "Hello, I'm Alice"
console.log(sayHello(user2)); // "Hello, I'm Bob"
