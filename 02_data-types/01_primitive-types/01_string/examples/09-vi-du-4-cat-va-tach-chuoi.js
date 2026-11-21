var url = 'https://example.com/path/page.html';

// slice — cắt (hỗ trợ index âm)
console.log(url.slice(8));           // "example.com/path/page.html" — từ index 8 đến cuối
console.log(url.slice(-5));          // ".html" — 5 ký tự cuối
console.log(url.slice(8, 19));       // "example.com"

// substring — tương tự slice nhưng không hỗ trợ index âm
console.log(url.substring(8, 19));   // "example.com"

// split — tách thành mảng
var parts = url.split('/');
console.log(parts);  // ['https:', '', 'example.com', 'path', 'page.html']

var csv = 'Sơn,23,JavaScript';
var [name, age, subject] = csv.split(',');
console.log(name, age, subject);  // "Sơn" "23" "JavaScript"
