class Dog extends Animal {
  // không có constructor
  // JS tự thêm: constructor(...args) { super(...args); }
}
const dog = new Dog("Rex"); // ✅ works — auto super()
