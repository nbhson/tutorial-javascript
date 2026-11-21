   const x = 1
   (function() { console.log("iife"); })();
   // ❌ Có thể lỗi nếu engine không tự chèn ;
   // ✅ Luôn có ; trước IIFE
   const x = 1;
   (function() { console.log("iife"); })();
