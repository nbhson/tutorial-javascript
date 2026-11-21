   // ❌ Rất khó đọc
   let x = (init(), validate(), transform(), finalize());
   // ✅ Nên viết thành các dòng riêng
   init();
   if (!validate()) throw new Error("invalid");
   const result = transform();
   return finalize(result);
