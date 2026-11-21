// Constructor pattern
function Person(name, age) {
  this.name = name;
  this.age = age;
}
Person.prototype.greet = function() {
  return `Hi, I'm ${this.name}, ${this.age} years old`;
};

// Class pattern (tương đương)
class PersonClass {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  greet() {
    return `Hi, I'm ${this.name}, ${this.age} years old`;
  }
}

const p1 = new Person("An", 20);
const p2 = new PersonClass("An", 20);
console.log(p1.greet()); // "Hi, I'm An, 20 years old"
console.log(p2.greet()); // "Hi, I'm An, 20 years old"
console.log(p1 instanceof Person); // true
console.log(p2 instanceof PersonClass); // true
