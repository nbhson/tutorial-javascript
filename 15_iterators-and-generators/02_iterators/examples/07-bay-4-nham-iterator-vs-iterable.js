// Iterator có next()
const it = [1,2,3][Symbol.iterator]();
console.log(typeof it.next); // 'function' ✅ là iterator

// Iterable có Symbol.iterator
console.log(typeof [1,2,3][Symbol.iterator]); // 'function' ✅ là iterable
