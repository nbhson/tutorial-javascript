class Parent {
  static staticMethod() { return "parent"; }
}
class Child extends Parent {}

console.log(Child.staticMethod()); // "parent" ✅
console.log((new Child()).staticMethod()); // ❌ TypeError
