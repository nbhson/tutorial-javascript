// Hàm tính giá trị tuyệt đối
const abs = (x) => x < 0 ? -x : x;
console.log(abs(-5)); // 5
console.log(abs(5));  // 5
console.log(abs(0));  // 0

// Hàm phân loại điểm
const grade = (score) =>
  score >= 9 ? "Xuất sắc" :
  score >= 8 ? "Giỏi" :
  score >= 6.5 ? "Khá" :
  score >= 5 ? "Trung bình" : "Yếu";

console.log(grade(8.5)); // "Giỏi"
console.log(grade(4));   // "Yếu"
