class Animal {}
class Dog extends Animal {
  constructor() {
    this.legs = 4; // ❌ ReferenceError: Must call super constructor
  }
}
// Fix: thêm super() trước
class Dog extends Animal {
  constructor() {
    super(); // ✅
    this.legs = 4;
  }
}
