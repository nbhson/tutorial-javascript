// Non-strict mode: tự động tạo biến global (việc xấu!)
num = 5;              // tạo window.num = 5 — ngầm!
console.log(num);     // 5

// Strict mode: bắt lỗi ngay
"use strict";
num = 5;              // ❌ ReferenceError: num is not defined
