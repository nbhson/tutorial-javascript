class Dog extends Animal {
  constructor(name) {
    this.legs = 4; // ❌ ReferenceError: must call super first
    super(name);
  }
}
// ✅ Đúng:
class Dog extends Animal {
  constructor(name) {
    super(name); // ✅ trước
    this.legs = 4;
  }
}
