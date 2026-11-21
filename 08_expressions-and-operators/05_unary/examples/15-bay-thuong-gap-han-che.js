   const obj = { a: 1 };
   delete obj.a; // true

   let x = 1;
   delete x;     // false (non-strict) / TypeError (strict)
