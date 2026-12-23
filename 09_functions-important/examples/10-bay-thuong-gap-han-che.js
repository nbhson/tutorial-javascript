   // ❌ Callback hell
   step1(function(a) {
     step2(a, function(b) {
       step3(b, function(c) {
         step4(c, function(d) {
           // ...
         });
       });
     });
   });
