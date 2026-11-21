   function outer() {
     const inner = () => console.log(arguments);
     inner(100); // Arguments(1) [1] — kế thừa arguments của outer, không phải inner!
   }
   outer(1);
