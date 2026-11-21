   // ❌ Danger — default array shared
   function bad(items = []) {
     items.push(1);
     return items;
   }
   bad(); // [1]
   bad(); // [1, 1] ← shared mutable default!

   // ✅ Safe — create new each time
   function good(items = undefined) {
     items = items || [];
     items.push(1);
     return items;
   }
