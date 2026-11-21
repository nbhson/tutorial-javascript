class Dog extends Animal {
  constructor() {
    this.legs = 4; // ❌ ReferenceError
    super();       // quá muộn
  }
}
