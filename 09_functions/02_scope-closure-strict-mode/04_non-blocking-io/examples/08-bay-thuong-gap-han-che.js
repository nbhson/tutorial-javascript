   // ❌ Unhandled rejection
   Promise.reject(new Error("oops"));

   // ✅ Handle mọi path
   Promise.reject(new Error("oops")).catch(err => console.error(err));
   // hoặc global handler
   process.on("unhandledRejection", err => console.error(err));
