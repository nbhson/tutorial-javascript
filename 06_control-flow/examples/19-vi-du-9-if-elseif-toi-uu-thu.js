const score = 85;
// Sắp xếp từ điều kiện chặt nhất đến lỏng nhất
if (score >= 9) {
  console.log("Xuất sắc");
} else if (score >= 8) {
  console.log("Giỏi"); // → in ra
} else if (score >= 6.5) {
  console.log("Khá");
} else if (score >= 5) {
  console.log("Trung bình");
} else {
  console.log("Yếu");
}
