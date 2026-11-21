var text = 'JavaScript là ngôn ngữ thú vị. Học JavaScript rất vui!';

// indexOf — vị trí đầu tiên
console.log(text.indexOf('ngôn ngữ'));   // 11
console.log(text.indexOf('Python'));     // -1 (không tìm thấy)

// lastIndexOf — vị trí cuối cùng
console.log(text.lastIndexOf('JavaScript')); // 31

// includes — kiểm tra tồn tại (ES2015)
console.log(text.includes('thú vị'));    // true
console.log(text.includes('Python'));    // false

// search — regex
console.log(text.search(/ngôn\s+ngữ/)); // 11

// replace — thay 1 lần
console.log(text.replace('JavaScript', 'TypeScript'));
// "TypeScript là ngôn ngữ thú vị. Học JavaScript rất vui!"

// replaceAll — thay tất cả (ES2021)
console.log(text.replaceAll('JavaScript', 'TypeScript'));
// "TypeScript là ngôn ngữ thú vị. Học TypeScript rất vui!"

// replace với regex + flag g
console.log(text.replace(/JavaScript/g, 'TypeScript'));
// "TypeScript là ngôn ngữ thú vị. Học TypeScript rất vui!"
