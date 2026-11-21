const user = { name: "Sơn", age: 25 };

user.name = "Nam";         // ✅ sửa thuộc tính
user.email = "nam@example.com";  // ✅ thêm thuộc tính mới
console.log(user);         // { name: 'Nam', age: 25, email: 'nam@example.com' }

// user = {};               // ❌ TypeError: Assignment to constant variable
// user = { name: "Hoa" }; // ❌ TypeError
