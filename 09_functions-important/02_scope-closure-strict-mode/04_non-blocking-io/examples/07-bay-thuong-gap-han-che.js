   // ❌ Callback hell
   step1(function(a) {
     step2(a, function(b) {
       step3(b, function(c) {
         step4(c, function(d) {
           // ... deep nesting
         });
       });
     });
   });

   // ✅ Async/await — flat structure
   async function flow() {
     const a = await step1();
     const b = await step2(a);
     const c = await step3(b);
     const d = await step4(c);
   }
