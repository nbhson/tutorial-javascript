function memoize(fn) {
  const cache = new Map(); // closure giữ cache
  return function(...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) {
      return cache.get(key);
    }
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}

// Fibonacci memoized — O(n) thay vì O(2^n)
const fibMemo = memoize(function(n) {
  if (n <= 1) return n;
  return fibMemo(n - 1) + fibMemo(n - 2);
});
console.log(fibMemo(50)); // 12586269025 — instant! (memoized)
console.log(fibMemo(50)); // same — lấy từ cache, không tính lại
