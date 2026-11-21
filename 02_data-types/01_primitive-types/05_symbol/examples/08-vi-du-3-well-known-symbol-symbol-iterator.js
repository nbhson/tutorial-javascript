// Array có Symbol.iterator sẵn
const arr = [1, 2, 3];
const iterator = arr[Symbol.iterator]();
console.log(iterator.next()); // { value: 1, done: false }
console.log(iterator.next()); // { value: 2, done: false }
console.log(iterator.next()); // { value: 3, done: false }
console.log(iterator.next()); // { value: undefined, done: true }

// for...of tự động dùng Symbol.iterator
for (const item of arr) {
  console.log(item); // 1, 2, 3
}

// Spread also uses Symbol.iterator
const copied = [...arr];
console.log(copied); // [1, 2, 3]
