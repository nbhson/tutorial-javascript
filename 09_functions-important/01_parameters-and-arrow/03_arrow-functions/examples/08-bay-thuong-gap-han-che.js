   // ❌ ReferenceError
   hello();
   const hello = () => console.log("hi");
   // ✅ Đúng
   const hello = () => console.log("hi");
   hello();
