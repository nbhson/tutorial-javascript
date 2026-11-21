const fibonacci = {
  *[Symbol.iterator]() {
    let a = 0, b = 1;
    for (let i = 0; i < 10; i++) {
      yield a;
      [a, b] = [b, a + b];
    }
  }
};

console.log([...fibonacci]); // [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
