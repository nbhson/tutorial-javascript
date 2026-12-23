   function boom() { boom(); } // vô hạn đệ quy
   boom(); // RangeError: Maximum call stack size exceeded
   // Giới hạn: ~10,000-15,000 frames trong V8 (Chrome/Node)
