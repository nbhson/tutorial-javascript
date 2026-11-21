   try {
     throw new Error("nguồn");
   } finally {
     throw new Error("finally"); // override "nguồn"
   }
   // Uncaught Error: finally
