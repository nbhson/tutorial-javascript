   // Non-strict mode — arguments và parameter shared reference
   function example(a) {
     a = 99;
     console.log(arguments[0]); // 99 ← thay đổi!
   }
   example(1);

   // ✅ Strict mode — decoupled
   "use strict";
   function exampleStrict(a) {
     a = 99;
     console.log(arguments[0]); // 1 ← không ảnh hưởng
   }
   exampleStrict(1);
