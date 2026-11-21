// Về mặt ngôn ngữ, đây là:
let temp = new String("abc");
temp.toUpperCase();     // "ABC"
// temp bị discard

// Bạn KHÔNG nên dùng new String() — tạo object wrapper rõ ràng:
typeof new String("abc"); // "object" ❌
typeof "abc";              // "string" ✅
