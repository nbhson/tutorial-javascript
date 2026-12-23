   try {
     setTimeout(() => { throw new Error("lỗi async"); }, 1000);
   } catch (e) {
     // KHÔNG bao giờ chạy — lỗi async nằm ngoài try block
   }
   // Phải dùng .catch() hoặc async/await
