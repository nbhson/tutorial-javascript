   function example() {
     arguments.map(x => x); // TypeError: arguments.map is not a function
     Array.from(arguments).map(x => x); // ✅
   }
