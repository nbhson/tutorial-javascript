// ✅ ES2025: RegExp.escape() — chuẩn hóa, xử lý toàn bộ syntax chars
const userInput = 'a+b (c)';
const escaped = RegExp.escape(userInput);
console.log(escaped);       // 'a\\+b\\ \\(c\\)'

const re = new RegExp(escaped);
console.log(re.test('a+b (c)'));  // true — match literal chính xác
console.log(re.test('aab c'));    // false
