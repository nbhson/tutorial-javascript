   function greet(name = "Guest") { console.log(name); }
   greet(undefined); // "Guest" ✓
   greet(null);      // "null" ← default KHÔNG áp dụng!
   greet(0);         // "0" ← default KHÔNG áp dụng!
   greet("");        // "" ← default KHÔNG áp dụng!

   // ✅ Dùng nullish coalescing trong function body
   function greet2(name = "Guest") {
     console.log(name ?? "Guest");
   }
