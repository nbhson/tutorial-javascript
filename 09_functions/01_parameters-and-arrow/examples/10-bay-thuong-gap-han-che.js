   function bad(n) { return bad(n - 1); } // Infinity recursion
   bad(10); // RangeError: Maximum call stack size exceeded
