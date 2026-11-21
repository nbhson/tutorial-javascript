   const arr = [1, 2];
   Array.prototype.custom = 99;
   for (const key in arr) {
     console.log(key); // "0", "1", "custom" ← không mong muốn!
   }
