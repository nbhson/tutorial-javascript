// const khóa THAM CHIẾU, không khóa NỘI DUNG
const user = { name: "Nam", age: 25 };

user.name = "Hoa";   // ✅ OK — sửa thuộc tính bên trong object
user.age = 26;       // ✅ OK — thêm/sửa thuộc tính
console.log(user);   // { name: 'Hoa', age: 26 }

// user = {};         // ❌ TypeError: Assignment to constant variable
