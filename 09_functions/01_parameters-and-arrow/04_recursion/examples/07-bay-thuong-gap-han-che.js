   // Tail recursive — vẫn stack overflow vì JS không có TCO
   function factTail(n, acc = 1) {
     if (n <= 1) return acc;
     return factTail(n - 1, n * acc); // tail call, nhưng không được optimize
   }
   factTail(20000); // RangeError vẫn xảy ra
