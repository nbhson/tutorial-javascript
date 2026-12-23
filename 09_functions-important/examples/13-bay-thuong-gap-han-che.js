   function greet(name = "Guest") { console.log(name); }
   greet(undefined); // "Guest" ✓
   greet(null);      // "null" ← không dùng default!
   greet(0);         // "0" ← không dùng default!
