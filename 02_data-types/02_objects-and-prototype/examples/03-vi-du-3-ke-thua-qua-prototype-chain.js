function Animal(name) {
  this.name = name;
}
Animal.prototype.speak = function () {
  return `${this.name} makes a sound`;
};

function Dog(name, breed) {
  Animal.call(this, name);  // call parent constructor
  this.breed = breed;
}

// Kế thừa: Dog.prototype inherit từ Animal.prototype
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;

// Thêm method riêng cho Dog
Dog.prototype.bark = function () {
  return `${this.name} barks: Woof!`;
};

const dog = new Dog("Buddy", "Labrador");
console.log(dog.speak());    // "Buddy makes a sound" — from Animal.prototype
console.log(dog.bark());     // "Buddy barks: Woof!" — from Dog.prototype
console.log(dog instanceof Animal); // true — prototype chain: dog → Dog.prototype → Animal.prototype
