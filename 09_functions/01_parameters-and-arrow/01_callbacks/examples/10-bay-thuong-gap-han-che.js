   function safeCall(fn) {
     if (typeof fn !== "function") throw new TypeError("Expected a function");
     return fn();
   }
