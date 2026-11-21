   function example() {
     arguments.map(x => x * 2); // TypeError: arguments.map is not a function
     // ✅ Sửa
     Array.from(arguments).map(x => x * 2);
   }
