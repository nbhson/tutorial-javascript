"use strict";

// Non-strict: num tự động trở thành global property
// num = 5;  // nếu bỏ "use strict", dòng này tạo window.num

// Strict: phải khai báo biến trước khi gán
let num = 5;
num = 10;         // ✅ gán lại
console.log(num); // 10

// var trong strict mode vẫn hoạt động nhưng vẫn function-scoped
var legacy = "ES5";
console.log(legacy); // "ES5"
