const ClassName = class {
  constructor() { ... }
};

// Named class expression (name available inside class)
const Foo = class Foo {
  static isFoo() { return this === Foo; }
};
