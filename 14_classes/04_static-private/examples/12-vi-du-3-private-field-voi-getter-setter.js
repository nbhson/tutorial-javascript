class Counter {
  #value = 42;               // private field
  
  get value() { return this.#value; }
  set value(v) { 
    if (typeof v !== "number") throw new TypeError("Must be number");
    this.#value = v; 
  }
  
  #privateMethod() {
    return this.#value * 2;
  }
  
  double() {
    return this.#privateMethod();
  }
}

const c = new Counter();
console.log(c.value);   // 42
c.value = 100;
console.log(c.value);   // 100
console.log(c.double()); // 200
// console.log(c.#value);    // ❌ SyntaxError
// console.log(c.#privateMethod()); // ❌ SyntaxError
