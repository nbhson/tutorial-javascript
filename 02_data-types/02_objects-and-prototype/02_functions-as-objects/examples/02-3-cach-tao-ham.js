// 1. Function declaration — được hoisting (gọi trước vẫn chạy)
function func_1() {}

// 2. Function expression — gán hàm cho biến, KHÔNG hoisting
var func_2 = function () {};

// 3. Arrow function (anonymous) — thường làm callback
setTimeout(() => {}, 1000);
