// Object thường + generator shorthand làm iterable
const obj = {
  *[Symbol.iterator]() {   // * = generator method
    yield 1;
    yield 2;
    yield 3;
  }
};

// Dùng với for...of
for (const x of obj) console.log(x); // 1, 2, 3

// Gọi tay next()
const it = obj[Symbol.iterator]();
console.log(it.next()); // { value: 1, done: false }
console.log(it.next()); // { value: 2, done: false }
console.log(it.next()); // { value: 3, done: false }
console.log(it.next()); // { value: undefined, done: true }
