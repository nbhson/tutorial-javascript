class Parent {
  constructor(prop1) {
    this.prop1 = prop1;
  }
  method1() { return "parent"; }
}

class Child extends Parent {
  constructor(prop1, prop2) {
    super(prop1);         // gọi Parent constructor
    this.prop2 = prop2;   // init Child-specific props
  }
  
  method1() {
    return `${super.method1()} + child override`;
  }
  
  method2() {
    return "child only";
  }
}
