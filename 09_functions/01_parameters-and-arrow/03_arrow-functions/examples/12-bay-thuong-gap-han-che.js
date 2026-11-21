   const fn = () => {};
   throw new Error(); // stack: Error at fn (...)
   // vs
   function namedFn() {} // stack: Error at namedFn (...)
