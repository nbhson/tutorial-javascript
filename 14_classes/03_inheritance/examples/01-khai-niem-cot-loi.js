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
    super.speak();      // gọi phương thức cha, phải qua super
    console.log(this.name + " barks");
  }
}
