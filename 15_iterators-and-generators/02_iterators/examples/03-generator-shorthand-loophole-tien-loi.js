const obj = {
  *[Symbol.iterator]() {   // * ở trước Symbol.iterator = generator method
    yield 1;
    yield 2;
    yield 3;
  }
};
