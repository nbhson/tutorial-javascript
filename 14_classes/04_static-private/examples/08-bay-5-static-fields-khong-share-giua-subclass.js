class Parent {
  static count = 0;
  static increment() { Parent.count++; }
}
class Child extends Parent {}

Parent.increment();
console.log(Parent.count); // 1
console.log(Child.count);  // 0 — separate static namespace!
