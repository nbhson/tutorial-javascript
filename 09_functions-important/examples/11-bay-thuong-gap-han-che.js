   // ❌ Vô hạn — không có base case
   function boom() { boom(); }
   boom(); // Maximum call stack size exceeded

   // ✅ Có base case
   function factorial(n) {
     if (n <= 1) return 1; // base case
     return n * factorial(n - 1);
   }
