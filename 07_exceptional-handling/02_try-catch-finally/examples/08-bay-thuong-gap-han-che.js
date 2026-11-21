   try {
     setTimeout(() => { throw new Error("async"); }, 0);
   } catch (e) {
     // KHÔNG chạy — lỗi async nằm ngoài try
   }
