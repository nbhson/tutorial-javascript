// Chỉ chạy trong browser
setTimeout(() => console.log("setTimeout"), 1000);   // sau 1s in setTimeout
setInterval(() => console.log("setInterval"), 1000); // mỗi 1s in setInterval

// Parser helpers
console.log(parseInt("42px"));    // 42
console.log(parseFloat("3.14"));  // 3.14
console.log(isNaN("abc"));        // true (deprecated — prefer Number.isNaN)
console.log(Number.isNaN("abc")); // false — không ép kiểu
