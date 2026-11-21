const b = { name: "JS" };
b.name = "PHP";  // ✅ OK — sửa thuộc tính bên trong object
b.age = 89;      // ✅ OK — thêm thuộc tính mới
// b = {};       // ❌ TypeError: Assignment to constant variable
