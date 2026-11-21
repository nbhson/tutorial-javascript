class Creature {
  constructor(type) {
    this.type = type;
  }
  breathe() { return `${this.type} breathes`; }
}

class Animal extends Creature {
  constructor(name) {
    super("animal");
    this.name = name;
  }
  speak() { return `${this.name} makes sound`; }
}

class Dog extends Animal {
  constructor(name) {
    super(name);
  }
  speak() {
    return `${super.speak()} — Woof!`;
  }
  fetch() { return `${this.name} fetches the ball`; }
}

const rex = new Dog("Rex");
console.log(rex.breathe()); // "animal breathes"
console.log(rex.speak());   // "Rex makes sound — Woof!"
console.log(rex.fetch());   // "Rex fetches the ball"
console.log(rex instanceof Dog);      // true
console.log(rex instanceof Animal);   // true
console.log(rex instanceof Creature); // true
