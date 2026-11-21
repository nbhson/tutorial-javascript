const arr = [1, 2, 3];
const it = arr[Symbol.iterator]();
console.log([...it]); // [1, 2, 3]
console.log([...it]); // []  ← iterator đã done, phải lấy lại
const it2 = arr[Symbol.iterator]();
console.log([...it2]); // [1, 2, 3] ✅
