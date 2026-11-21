const obj = { first: 1, second: 2 };
// obj[Symbol.iterator] là undefined
for (const v of obj) {
  // ❌ TypeError: obj is not iterable
}
// Fix: thêm Symbol.iterator
obj[Symbol.iterator] = function*() { yield* Object.values(this); };
