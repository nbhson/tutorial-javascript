class Parent {
  #secret = "parent-secret";
}
class Child extends Parent {
  reveal() {
    return this.#secret; // ❌ ReferenceError — private field không visible in subclass
  }
}
