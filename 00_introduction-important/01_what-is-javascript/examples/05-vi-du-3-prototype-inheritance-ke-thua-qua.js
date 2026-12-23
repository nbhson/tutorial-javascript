// Tạo object gốc (prototype)
const dongVat = { tiengKeu: "..." };

// Tạo object mới kế thừa từ dongVat
const conCho = Object.create(dongVat);
conCho.ten = "Buddy";

console.log(conCho.ten);             // "Buddy" — thuộc tính riêng
console.log(conCho.tiengKeu);        // "..." — kế thừa từ prototype
console.log(Object.getPrototypeOf(conCho) === dongVat); // true
