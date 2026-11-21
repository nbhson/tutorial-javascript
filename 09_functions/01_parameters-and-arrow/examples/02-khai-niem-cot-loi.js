   // Hoisted
   hello(); // ✅ chạy được
   function hello() {}

   // Not hoisted
   hi(); // ❌ ReferenceError
   const hi = function() {};
