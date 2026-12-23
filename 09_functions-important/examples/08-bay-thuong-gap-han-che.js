   // ✅ Hoạt động
   hello();
   function hello() { console.log("hi"); }

   // ❌ ReferenceError
   hi();
   const hi = function() { console.log("hi"); };
