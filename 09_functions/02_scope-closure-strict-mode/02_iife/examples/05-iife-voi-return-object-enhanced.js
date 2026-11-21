const counter = (function(initial = 0) {
  let count = initial;
  return {
    get() { return count; },
    inc() { return ++count; },
    dec() { return --count; },
    reset(val = 0) { count = val; return count; }
  };
})(10); // start from 10

console.log(counter.get()); // 10
console.log(counter.inc()); // 11
console.log(counter.dec()); // 10
