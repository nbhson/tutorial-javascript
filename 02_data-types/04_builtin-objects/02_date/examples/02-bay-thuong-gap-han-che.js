// Bẫy 1 minh họa
const feb = new Date(2024, 1, 1);      // tháng 1 (index) = Feb
console.log(feb.getMonth());            // 1
console.log(feb.toLocaleDateString("vi-VN")); // 1/2/2024

// Bẫy 6 minh họa
const bad = new Date("not-a-date");
console.log(bad.toString());            // "Invalid Date"
console.log(Number.isNaN(bad.getTime())) // true — cách detect chuẩn
