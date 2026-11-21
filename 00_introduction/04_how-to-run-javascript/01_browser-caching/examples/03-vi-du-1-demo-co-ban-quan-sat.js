// app.js — file JS riêng biệt
console.log("APP loaded from cache or network");
console.log("APP 2");
console.log("APP 3");

// Lần reload thứ nhất: Network tab thấy app.js với size ~100B, từ localhost
// Lần reload thứ hai: Network tab thấy app.js với size "(memory cache)" hoặc "(disk cache)"
// Thời gian: ~0ms thay vì ~50ms
