function makeCounter() {
  let counter = 0;           // biến trong scope của makeCounter
  return function () {
    counter++;               // closure "nhớ" counter từ outer scope
    return counter;
  };
}
const count1 = makeCounter();
const count2 = makeCounter();
console.log(count1());       // 1 — count1 có scope riêng
console.log(count2());       // 1 — count2 có scope riêng (không dính count1)
console.log(count1());       // 2
