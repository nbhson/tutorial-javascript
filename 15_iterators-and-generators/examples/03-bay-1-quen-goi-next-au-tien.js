function* gen() { yield 1; }
const g = gen();
// g chưa chạy — phải gọi g.next() lần đầu mới bắt đầu
console.log(g.next().value); // 1
