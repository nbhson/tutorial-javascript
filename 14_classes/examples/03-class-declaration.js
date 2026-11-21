class ClassName {
  // Constructor
  constructor(param1, param2) {
    this.param1 = param1;
    this.param2 = param2;
  }
  
  // Instance method
  method1() {
    return this.param1;
  }
  
  // Getter
  get computed() {
    return this.param1 + this.param2;
  }
  
  // Setter
  set computed(value) {
    this.param1 = value;
  }
  
  // Static method
  static staticMethod() {
    return "called on class";
  }
  
  // Private field (ES2022)
  #privateField = 42;
  
  #privateMethod() {
    return this.#privateField;
  }
}
