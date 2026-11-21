const Flyable = {
  fly() { return `${this.name} is flying!`; }
};

const Swimmable = {
  swim() { return `${this.name} is swimming!` };
};

class Duck {
  constructor(name) { this.name = name; }
}
Object.assign(Duck.prototype, Flyable, Swimmable);

const donald = new Duck("Donald");
console.log(donald.fly()); // "Donald is flying!"
console.log(donald.swim()); // "Donald is swimming!"
