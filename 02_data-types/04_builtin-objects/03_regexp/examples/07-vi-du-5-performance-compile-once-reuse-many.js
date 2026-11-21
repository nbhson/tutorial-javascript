// ❌ Lạm dụng: compiler mỗi lần gọi
function checkEmailBad(str) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(str);
}
checkEmailBad("a@b.c"); // compile regex mới mỗi lần!

// ✅ Hiệu quả: compiler 1 lần, lưu cache
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function checkEmailGood(str) {
  return emailRe.test(str);
}
checkEmailGood("a@b.c"); // regex đã compile, chỉ chạy match
