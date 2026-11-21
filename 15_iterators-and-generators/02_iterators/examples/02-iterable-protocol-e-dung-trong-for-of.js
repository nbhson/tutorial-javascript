const iterable = {
  [Symbol.iterator]() {
    let count = 0;
    return {
      next() {
        count++;
        return count <= 3
          ? { value: count, done: false }
          : { value: undefined, done: true };
      }
    };
  }
};

// Dùng được ngay:
for (const n of iterable) console.log(n); // 1, 2, 3
console.log([...iterable]);               // [1, 2, 3]
