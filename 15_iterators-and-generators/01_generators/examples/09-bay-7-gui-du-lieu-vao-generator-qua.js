function* gen() {
  const x = yield 'hello'; // lần next() thứ 2 truyền value vào x
  yield x * 2;
}
const g = gen();
g.next();           // { value: 'hello', done: false }
g.next(5);          // { value: 10, done: false }  ← x = 5
