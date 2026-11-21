   // ❌ Chậm với loop lớn
   let result = "";
   for (let i = 0; i < 10000; i++) {
     result += "item" + i;
   }

   // ✅ Nhanh hơn — array join pattern
   const parts = [];
   for (let i = 0; i < 10000; i++) {
     parts.push("item" + i);
   }
   const result2 = parts.join("");
