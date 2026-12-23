   // ❌ Chặn event loop — UI đơ trong lúc tính
   for (let i = 0; i < 1e9; i++) {} // CPU-bound, blocks everything

   // ✅ Chia nhỏ với setTimeout — yield control back to event loop
   function chunkedWork(chunk, total, callback, index = 0) {
     const end = Math.min(index + chunk, total);
     for (let i = index; i < end; i++) {
       // do work...
     }
     if (end < total) {
       setTimeout(() => chunkedWork(chunk, total, callback, end), 0);
     } else {
       callback();
     }
   }
