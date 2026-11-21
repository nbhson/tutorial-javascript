class Foo {
  constructor() { this.x = 1; }
  static method() {
    console.log(this.x); // ❌ undefined — this là class, không phải instance
  }
}
Foo.method(); // undefined
