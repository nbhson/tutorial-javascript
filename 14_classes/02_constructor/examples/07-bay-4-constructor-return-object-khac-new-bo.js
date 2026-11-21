class Foo {
  constructor() {
    this.x = 1;
    return { y: 2 }; // return object khác
  }
}
const f = new Foo();
console.log(f.x); // undefined — f là {y: 2}, không phải Foo instance
console.log(f.y); // 2
