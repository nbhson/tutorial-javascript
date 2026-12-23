   const x = 1
   (function() { console.log("iife"); })();
   // ❌ Có thể gây SyntaxError hoặc unexpected behavior
   // ✅ Luôn có ;
   const x = 1;
   (function() { console.log("iife"); })();
