function createCounter() {
  let counter = 0;
  function increase() {
    return ++counter; // tham chiếu biến ngoài phạm vi
  }
  return increase;
}

const _counter1 = createCounter();
console.log(_counter1()); // 1
console.log(_counter1()); // 2 — vẫn "nhớ" counter = 1 ở lần trước
console.log(_counter1()); // 3
