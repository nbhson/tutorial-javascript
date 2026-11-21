   const obj = {
     values: [1, 2, 3],
     printAll() {
       this.values.forEach(function(v) {
         console.log(this); // window/global, not obj!
       });
     }
   };
   // ✅ Sửa: dùng arrow hoặc bind
   printAll() {
     this.values.forEach((v) => console.log(this));
   }
