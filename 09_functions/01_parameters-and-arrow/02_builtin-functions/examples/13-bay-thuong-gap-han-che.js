   const obj = {
     name: "Sơn",
     sayName() {
       setTimeout(function() { console.log(this.name); }, 100);
       // ❌ this === window, in undefined
     }
   };
   // ✅ Sửa
   sayName() {
     setTimeout(() => console.log(this.name), 100);
   }
