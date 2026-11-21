   function regular() { console.log(arguments); }
   regular(1, 2, 3); // Arguments(3) [1, 2, 3]

   const arrow = () => { console.log(arguments); };
   arrow(1, 2); // ReferenceError: arguments is not defined
