   // Deep nesting — memory pressure
   function deep(n) {
     if (n === 0) return;
     return deep(n - 1) + 1; // mỗi call tạo new execution context
   }
   deep(10000); // có thể stack overflow!
