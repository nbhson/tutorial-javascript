class Animal {
  constructor(name) {
    this.name = name;
  }
  speak() {
    console.log(this.name + " makes noise");
  }
}

class Dog extends Animal {
  speak() {
    super.speak();                       // Rex makes noise
    console.log(this.name + " barks");   // Rex barks
  }
}

const dog = new Dog("Rex");
dog.speak();
// Rex makes noise
// Rex barks
