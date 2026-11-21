const bird = { species: "Kestrel" };

// ✅ OK — sửa thuộc tính bên trong object (mutation)
bird.species = "Striated Caracara";
bird.color = "brown";

// ✅ OK — thêm property mới
console.log(bird); // { species: 'Striated Caracara', color: 'brown' }

// ❌ TypeError — không gán lại được THAM CHIẾU
// bird = {};
// bird = { species: "Eagle" };
