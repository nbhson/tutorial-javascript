class Foo {
  #x = 1;
}
const f = new Foo();
console.log(f.#x); // ❌ SyntaxError: Private field '#x' must be declared
// Lỗi ở phase parse, không phải runtime
