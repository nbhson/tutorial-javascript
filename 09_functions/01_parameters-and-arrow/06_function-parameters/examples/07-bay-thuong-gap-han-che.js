   function divide(a, b) {
     // Nếu gọi divide(10) → b = undefined → 10 / undefined = NaN
     return a / b; // Không throw, chỉ return NaN!
   }
   // ✅ Guard clause
   function divideSafe(a, b) {
     if (b === undefined) throw new Error("b is required");
     return a / b;
   }
