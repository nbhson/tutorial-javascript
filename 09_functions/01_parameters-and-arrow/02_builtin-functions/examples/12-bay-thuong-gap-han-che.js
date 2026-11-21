   setTimeout(() => {}, 1000);
   // Không clear được — quên lưu ID!
   const id = setTimeout(() => {}, 1000);
   clearTimeout(id); // ✅
