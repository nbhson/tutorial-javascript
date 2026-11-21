class ClassName {
  // 1. Constructor — khởi tạo instance
  constructor(param1, param2) {
    this.param1 = param1; // instance property
    this.param2 = param2;
  }
  
  // 2. Instance methods — đặt trên prototype
  method1() { return this.param1; }
  method2() { return this.param2; }
  
  // 3. Getter — property accessor
  get fullName() {
    return `${this.param1} ${this.param2}`;
  }
  
  // 4. Setter — property mutator
  set fullName(value) {
    [this.param1, this.param2] = value.split(" ");
  }
}
