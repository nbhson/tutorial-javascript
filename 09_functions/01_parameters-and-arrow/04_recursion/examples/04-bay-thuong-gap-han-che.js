   // ❌ Vô hạn — không có base case
   function boom() { boom(); }
   boom(); // RangeError: Maximum call stack size exceeded

   // ✅ Có base case
   function safe(n) {
     if (n <= 0) return;
     safe(n - 1);
   }
