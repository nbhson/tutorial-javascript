function createCounter() {
  let count = 0;
  return () => ++count;
}
const c = createCounter();
console.log(c(), c(), c()); // 1 2 3
