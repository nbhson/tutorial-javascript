   "use strict";
   const obj = Object.defineProperty({}, "x", { value: 1, writable: false });
   obj.x = 2; // TypeError: Cannot assign to read only property 'x'
