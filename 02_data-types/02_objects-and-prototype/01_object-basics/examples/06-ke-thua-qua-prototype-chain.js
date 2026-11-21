function Person(name) {
  this.name = name;
}
Person.prototype.greet = function () {
  return `Hello, I'm ${this.name}`;
};

function Superman(name, power) {
  Person.call(this, name);  // kế thừa constructor
  this.power = power;
}

// Prototype chain: Superman.prototype → Person.prototype → Object.prototype
Superman.prototype = Object.create(Person.prototype);
Superman.prototype.constructor = Superman;

Superman.prototype.fly = function () {
  return `${this.name} uses ${this.power} to fly!`;
};

const clark = new Superman("Clark", "strength");
console.log(clark.greet());  // "Hello, I'm Clark" — from Person.prototype
console.log(clark.fly());    // "Clark uses strength to fly!" — from Superman.prototype
