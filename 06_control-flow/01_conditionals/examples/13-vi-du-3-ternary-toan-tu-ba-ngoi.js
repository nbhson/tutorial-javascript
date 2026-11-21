// "Sơn" có 3 ký tự → "Sơn".length > 3 → false → trả về false
console.log("Sơn".length > 3 ? true : false); // false

// "Nguyễn" có 6 ký tự → "Nguyễn".length > 3 → true → trả về true
console.log("Nguyễn".length > 3 ? true : false); // true

// Kiểm tra chẵn/lẻ
console.log(100 % 2 === 0 ? "Chẵn" : "Lẻ"); // "Chẵn"
console.log(99 % 2 === 0 ? "Chẵn" : "Lẻ");  // "Lẻ"
