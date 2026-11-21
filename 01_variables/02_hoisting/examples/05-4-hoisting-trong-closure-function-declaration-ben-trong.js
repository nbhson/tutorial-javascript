function makeCounter() {
  let counter = 0;
  return increase;  // ✅ trả về tham chiếu dù increase định nghĩa phía dưới
  // increase được hoist trong phạm vi makeCounter
  function increase() {
    return ++counter;
  }
}
const c = makeCounter();
console.log(c());  // 1
console.log(c());  // 2
