   const name = null;
   const msg = `Hello ${name.toUpperCase()}`; // TypeError!
   // ✅ Safe: `Hello ${name?.toUpperCase() ?? "Guest"}`
