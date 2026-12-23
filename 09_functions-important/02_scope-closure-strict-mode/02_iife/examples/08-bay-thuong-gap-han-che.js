   // ❌ Function declaration — không phải IIFE
   function() { console.log("wrong"); }(); // SyntaxError

   // ✅ IIFE — có () wrap
   (function() { console.log("right"); })();
