   const obj = {
     name: "Sơn",
     // ❌ Arrow mất this của obj
     getName: () => console.log(this.name), // undefined trong browser
     // ✅ Function method giữ this
     getName() { console.log(this.name); } // "Sơn"
   };
