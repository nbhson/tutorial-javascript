   function a() { console.log("a start"); b(); console.log("a end"); }
   function b() { console.log("b"); }
   a();
   // Output: "a start" → "b" → "a end"
   // b chạy GIỮA a, không phải sau a — vì b pushed onto stack, runs, pops, then a continues
