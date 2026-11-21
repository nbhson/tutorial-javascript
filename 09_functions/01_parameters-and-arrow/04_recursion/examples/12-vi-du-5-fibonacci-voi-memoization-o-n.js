function fibMemo(n, memo = {}) {
  if (n in memo) return memo[n];           // đã tính, trả cache
  if (n <= 1) return n;                    // base case
  memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo); // tính và cache
  return memo[n];
}
console.log(fibMemo(50)); // 12586269025 — instant! (vs minutes với naive)

// Reverse memoization (top-down → bottom-up iterative)
function fibIterative(n) {
  if (n <= 1) return n;
  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) {
    [a, b] = [b, a + b]; // swap + add
  }
  return b;
}
console.log(fibIterative(50)); // 12586269025
