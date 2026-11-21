   const arr = [1, 2, 3];
   console.log(~arr.indexOf(4)); // 0 → falsy ← không tìm thấy
   console.log(~arr.indexOf(2)); // -2 → truthy ← tìm thấy
   // ❌ Cách cũ — khó đọc
   // ✅ Hiện đại: arr.includes(4)
