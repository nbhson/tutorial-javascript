   Array.prototype.customProp = 99;
   const arr = [1, 2];
   for (const k in arr) console.log(k); // "0", "1", "customProp" ← hại!
