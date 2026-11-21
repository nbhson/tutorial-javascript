"use strict";
let userName = "Sơn";

// ❌ Typo — trong non-strict sẽ tạo global `us erName` vô ý
// us erName = "An"; // tạo biến toàn cục mới!

// ✅ Trong strict — TypeError ngay lập tức
try {
  us erName = "An"; // SyntaxError hoặc TypeError tùy cách viết
} catch (e) {
  console.log("Detected typo:", e.message);
}

// ✅ Cách đúng
userName = "An"; // sửa đúng tên biến
console.log(userName); // "An"
