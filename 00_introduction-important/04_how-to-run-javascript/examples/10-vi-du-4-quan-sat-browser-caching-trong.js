// app.js — thư mục 01_browser-caching
console.log("APP");
console.log("APP 2");
console.log("APP 3");

// Lần reload đầu tiên: Network tab hiện app.js với size ~100B, từ "localhost"
// Lần reload thứ hai: Network tab hiện app.js với size "(memory cache)" hoặc "(disk cache)"
// Thời gian load: ~0ms thay vì ~50ms
