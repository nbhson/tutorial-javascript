   // ❌ Dễ nhầm thứ tự
   createUser("admin", "Sơn"); // role="admin", name="Sơn" ← ngược!

   // ✅ Dùng object destructuring
   function createUser({ name = "Ẩn danh", role = "user" } = {}) {
     return { name, role };
   }
   createUser({ role: "admin", name: "Sơn" }); // { name: "Sơn", role: "admin" }
