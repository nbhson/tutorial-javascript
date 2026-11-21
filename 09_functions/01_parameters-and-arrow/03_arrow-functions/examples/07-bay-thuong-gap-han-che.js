   // ❌ SyntaxError — { } bị hiểu là function body
   const getUser = (name) => { name: name };
   // ✅ Đúng — bọc object trong ()
   const getUser = (name) => ({ name });
