class Animal {
  constructor(name, weight) {
    this.name = name;
    this.weight = weight;
  }
}

class Cat extends Animal {
  constructor(name, weight, color) {
    super(name, weight); // explicit args
    this.color = color;
  }
}

// Hoặc tự động forward tất cả arguments
class Dog extends Animal {
  constructor(...args) {
    super(...args); // forward all args to parent
    this.legs = 4;
  }
}

const dog = new Dog("Rex", 30);
console.log(dog.name); // "Rex"
console.log(dog.weight); // 30
console.log(dog.legs); // 4
