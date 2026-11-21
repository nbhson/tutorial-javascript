function* gen() {
  const x = yield 1;  // lần next() thứ 2 gửi giá trị vào x
  console.log('received:', x);
  yield 2;
}
const g = gen();
g.next();           // { value: 1, done: false }
g.next('hello');    // received: hello → { value: 2, done: false }
