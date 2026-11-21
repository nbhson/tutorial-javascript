   console.log(null == undefined);   // true  — special case duy nhất
   console.log(null === undefined);  // false
   console.log("" == false);         // true  — rất dễ nhầm!
   console.log("" === false);        // false
   console.log([] == false);         // true  — [] → "" → false
   console.log([] === false);        // false
