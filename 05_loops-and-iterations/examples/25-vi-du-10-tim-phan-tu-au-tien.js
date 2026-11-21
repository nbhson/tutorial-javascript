const scores = [55, 72, 48, 91, 67];
for (const s of scores) {
  if (s >= 90) {
    console.log("Đạt:", s); // Đạt: 91
    break; // dừng ngay, không cần kiểm tra 67
  }
}
