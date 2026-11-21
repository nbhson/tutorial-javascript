// Nội dung app.js trong thư mục
console.log(+"42", -"42", !0, !!1); // 42 -42 true true

// Ép nhiều kiểu khác nhau
console.log(+"");     // 0
console.log(+null);   // 0
console.log(+true);   // 1
console.log(+false);  // 0
console.log(+undefined); // NaN
console.log(+"abc");  // NaN
