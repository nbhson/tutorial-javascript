   // Legacy code không strict
   function oldCode() {
     i = 10; // tạo global i — OK trong non-strict
   }
   // Bật strict + gọi oldCode → TypeError
   "use strict";
   oldCode(); // TypeError: i is not defined
