   // ❌ Bug kinh điển — var share same scope
   for (var i = 0; i < 3; i++) {
     setTimeout(() => console.log(i), 100); // in 3 3 3 — i = 3 ở lúc callback chạy
   }
   // ✅ Sửa bằng let (block scope)
   for (let i = 0; i < 3; i++) {
     setTimeout(() => console.log(i), 100); // in 0 1 2 — mỗi closure có i riêng
   }
