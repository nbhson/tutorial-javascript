   let defaultVal = 10;
   function test(a = defaultVal) { console.log(a); }
   defaultVal = 20;
   test(); // 20 ← evaluted tại call time, not definition time
