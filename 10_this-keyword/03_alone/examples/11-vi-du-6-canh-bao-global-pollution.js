// Non-strict: gán qua this = tạo global variable (nguy hiểm!)
this.secretKey = "abc123"; // tạo window.secretKey — dễ bị override
console.log(secretKey);    // "abc123" — biến toàn cục ẩn

// Fix: dùng strict mode hoặc declare var/let explicitly
"use strict";
// this.secretKey = "abc"; // TypeError — bảo vệ global scope
