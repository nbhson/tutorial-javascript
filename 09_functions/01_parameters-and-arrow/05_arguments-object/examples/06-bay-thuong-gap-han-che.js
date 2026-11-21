   // ❌ ReferenceError trong arrow
   const arrow = () => { console.log(arguments); };
   arrow(1, 2);

   // ✅ Dùng rest trong arrow
   const arrow = (...args) => { console.log(args); };
   arrow(1, 2); // [1, 2]
