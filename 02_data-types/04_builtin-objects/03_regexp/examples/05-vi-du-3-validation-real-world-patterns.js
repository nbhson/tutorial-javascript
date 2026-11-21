// Email Việt Nam (đơn giản)
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}
console.log(isValidEmail("nam@example.com"));    // true
console.log(isValidEmail("@invalid"));           // false

// Số điện thoại VN (0xxxxxxxxx, 10 ký tự, bắt đầu 03/05/07/08/09)
function isValidVNPhone(phone) {
  return /^0[35789]\d{8}$/.test(phone);
}
console.log(isValidVNPhone("0901234567"));       // true
console.log(isValidVNPhone("0123456789"));       // false — đầu số sai

// Mã bưu chính VN (6 chữ số)
function isValidPostcode(code) {
  return /^\d{6}$/.test(code);
}
console.log(isValidPostcode("700000"));          // true
