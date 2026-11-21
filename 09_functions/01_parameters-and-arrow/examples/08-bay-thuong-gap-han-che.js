   const obj = {
     name: "Sơn",
     sayName: () => console.log(this.name) // undefined (this là global/Module)
   };
