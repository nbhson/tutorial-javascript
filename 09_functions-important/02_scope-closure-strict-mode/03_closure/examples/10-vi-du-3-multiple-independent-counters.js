function createCounter(initial = 0) {
  let count = initial;
  return {
    increment() { return ++count; },
    decrement() { return --count; },
    getValue() { return count; },
    reset(val = 0) { count = val; return count; }
  };
}
const c1 = createCounter(10);
const c2 = createCounter(100);
console.log(c1.increment()); // 11
console.log(c2.increment()); // 101
console.log(c1.getValue());  // 11 — độc lập với c2
console.log(c2.getValue());  // 101 — mỗi closure có count riêng
