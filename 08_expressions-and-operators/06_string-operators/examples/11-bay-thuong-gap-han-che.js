   // ❌ Nhầm lẫn
   const obj = `{ name: "${name}" }`; // string, không phải object!
   // ✅ Đúng
   const obj = { name }; // object literal
