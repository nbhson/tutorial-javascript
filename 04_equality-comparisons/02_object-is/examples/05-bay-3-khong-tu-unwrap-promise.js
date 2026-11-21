const p1 = Promise.resolve(1);
const p2 = Promise.resolve(1);
Object.is(p1, p2) // false — 2 promise objects khác nhau
