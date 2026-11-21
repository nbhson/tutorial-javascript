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
    super.speak();          // gọi phương thức cha
    console.log(this.name + " barks");
  }
}
new Dog("Rex").speak();
// Rex makes noise
// Rex barks
