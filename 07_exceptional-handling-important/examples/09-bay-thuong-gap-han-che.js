   // ❌ Tránh trong vòng lặp tight
   for (let i = 0; i < 1000000; i++) {
     try { parseInt(str); } catch(e) {}
   }
   // ✅ Kiểm tra trước thay catch
   for (let i = 0; i < 1000000; i++) {
     if (isNaN(parseInt(str))) handleInvalid();
   }
