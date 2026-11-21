const bird = { species: "Kestrel" };
bird.species = "Striated Caracara"; // ✅ OK — sửa thuộc tính bên trong object
bird.color = "brown";               // ✅ OK — thêm thuộc tính mới
// bird = {};                       // ❌ TypeError: Assignment to constant variable

const numbers = [1, 2, 3];
numbers.push(4);         // ✅ OK — mutate array (push thay đổi nội dung)
// numbers = [5, 6];     // ❌ TypeError — không gán lại được tham chiếu
