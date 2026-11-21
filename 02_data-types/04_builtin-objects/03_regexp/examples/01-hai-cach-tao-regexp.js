// 1. Regex literal — khuyên dùng cho pattern tĩnh
const re = /ab+c/g;

// 2. Constructor — chỉ dùng khi pattern được build động từ string
const re2 = new RegExp("ab+c", "g");

// ⚠️ Khác nhau về escape: constructor cần double-escape vì string parser xử lý trước
const dynamicPattern = "hello";
const re3 = new RegExp(dynamicPattern + " world");   // "hello world"
const re4 = /hello world/;                            // tương đương
