// Animal prototype
const animalProto = {
  init(name, sound) {
    this.name = name;
    this.sound = sound;
    return this; // return cho chaining
  },
  speak() {
    return `${this.name} says ${this.sound}`;
  },
};

// Create objects với prototype = animalProto
const dog = Object.create(animalProto).init("Buddy", "Woof");
const cat = Object.create(animalProto).init("Whiskers", "Meow");

console.log(dog.speak());  // "Buddy says Woof"
console.log(cat.speak());  // "Whiskers says Meow"
console.log(dog.speak === cat.speak); // true — shared via prototype!
console.log(Object.getPrototypeOf(dog) === animalProto); // true
