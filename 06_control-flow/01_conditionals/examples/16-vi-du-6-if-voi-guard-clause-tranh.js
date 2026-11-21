function getTier(score) {
  if (score == null) return "Chưa có điểm";
  if (score >= 9) return "Xuất sắc";
  if (score >= 8) return "Giỏi";
  if (score >= 6.5) return "Khá";
  if (score >= 5) return "Trung bình";
  return "Yếu";
  // Không cần else — mỗi if return sớm, code phẳng, dễ đọc
}
