// "Sơn" có 3 ký tự → length > 3 là false → trả về false
console.log(("Sơn").length > 3 ? true : false); // false

// Thử với tên dài hơn
console.log(("Nguyễn").length > 3 ? true : false); // true

// Ứng dụng thực tế: check chẵn lẻ
console.log(100 % 2 === 0 ? "Chẵn" : "Lẻ"); // "Chẵn"
console.log(99 % 2 === 0 ? "Chẵn" : "Lẻ");  // "Lẻ"
