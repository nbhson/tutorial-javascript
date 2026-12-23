   // ❌ Over 10000 recursions → stack overflow
   function deep(n) {
     if (n === 0) return;
     return deep(n - 1) + 1;
   }
   deep(20000); // RangeError

   // ✅ Convert to iteration for large n
   function deepIter(n) {
     let result = 0;
     for (let i = 0; i < n; i++) result++;
     return result;
   }
