   // ❌ Bug kinh điển
   for (var i = 0; i < 3; i++) {
     setTimeout(() => console.log(i), 100); // in 3 3 3
   }
   // ✅ Sửa bằng let
   for (let i = 0; i < 3; i++) {
     setTimeout(() => console.log(i), 100); // in 0 1 2
   }
