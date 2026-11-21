console.log("a" + "b", "a".concat("b")); // "ab" "ab"
let s = "hi";
s += " there";
console.log(s); // "hi there"

// Thứ tự ảnh hưởng kết quả
console.log(1 + 2 + "3"); // "33" — cộng số trước, rồi nối
console.log("1" + 2 + 3); // "123" — nối hết
