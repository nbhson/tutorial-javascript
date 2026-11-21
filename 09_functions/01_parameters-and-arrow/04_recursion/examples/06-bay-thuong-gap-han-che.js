   // ❌ O(2^n) — tính lại fib(2) nhiều lần
   function fibBad(n) {
     if (n <= 1) return n;
     return fibBad(n - 1) + fibBad(n - 2);
   }
   fibBad(50); // rất lâu!

   // ✅ O(n) với memoization
   function fibMemo(n, memo = {}) {
     if (n in memo) return memo[n];
     if (n <= 1) return n;
     memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
     return memo[n];
   }
   console.log(fibMemo(50)); // 12586269025 — instant!
