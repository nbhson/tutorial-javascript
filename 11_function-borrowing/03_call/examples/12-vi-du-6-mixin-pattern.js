const flyable = {
  fly() { return `${this.name} is flying!`; }
};

function Bird(name) {
  this.name = name;
}
// Mixin: gán method của flyable vào Bird.prototype
Object.assign(Bird.prototype, flyable);

const sparrow = new Bird("Sparrow");
console.log(sparrow.fly()); // "Sparrow is flying!"
