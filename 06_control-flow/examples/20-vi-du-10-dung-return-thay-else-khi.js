function getDiscount(age) {
  if (age < 6) return "Miễn phí";
  if (age < 18) return "Giảm 50%";
  if (age < 60) return "Bình thường";
  return "Giảm 30%"; // người cao tuổi
  // Không cần else — mỗi if đều return, không cần nhánh mặc định
}
console.log(getDiscount(25)); // "Bình thường"
