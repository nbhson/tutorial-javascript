   function processData(data) {
     const result = heavyComputation(data);
     return () => result; // closure giữ result — result không bao giờ GC'd
   }
