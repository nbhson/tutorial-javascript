function* gen() { yield 1; }
const g = gen();
g.next(); // { value: 1, done: false }
g.next(); // { value: undefined, done: true }
g.next(); // { value: undefined, done: true }  ← vẫn return đúng, nhưng không có giá trị
