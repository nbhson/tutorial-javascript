class Foo {
  method() {
    x = 1; // ❌ TypeError: Cannot assign to read only property 'x' (strict mode)
  }
}
