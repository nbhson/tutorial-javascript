const age = 20;
const status = age >= 18 ? "người lớn" : "trẻ em";
console.log(status); // "người lớn"

const score = 75;
const grade = score >= 8 ? "Giỏi" : score >= 6.5 ? "Khá" : score >= 5 ? "Trung bình" : "Yếu";
// ⚠️ Ternary lồng nhau — tốt cho 2-3 nhánh, quá nhiều nên chuyển sang if/else
