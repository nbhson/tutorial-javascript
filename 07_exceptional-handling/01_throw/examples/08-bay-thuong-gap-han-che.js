   // ❌ Chương trình chết nếu div(1,0) được gọi
   div(1, 0);

   // ✅ An toàn
   try { div(1, 0); } catch (e) { console.log(e.message); }
