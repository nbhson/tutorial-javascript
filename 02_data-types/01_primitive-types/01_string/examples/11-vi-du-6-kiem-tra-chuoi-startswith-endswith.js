var email = 'user@example.com';
var filename = 'report.pdf';

// startsWith — kiểm tra prefix
console.log(email.startsWith('user'));     // true
console.log(email.startsWith('@'));        // false

// endsWith — kiểm tra suffix (phổ biến validate file extension)
console.log(filename.endsWith('.pdf'));    // true
console.log(filename.endsWith('.doc'));    // false

// includes — kiểm tra containment
console.log(email.includes('@'));          // true
console.log(email.includes('gmail'));      // false

// Kết hợp validate email đơn giản
function isValidEmail(email) {
  return email.includes('@') &&
         email.startsWith('user') &&
         email.endsWith('.com');
}
console.log(isValidEmail('user@example.com')); // true
