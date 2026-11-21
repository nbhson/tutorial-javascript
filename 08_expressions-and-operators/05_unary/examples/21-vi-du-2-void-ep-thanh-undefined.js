// Nội dung app.js trong thư mục
console.log(void 0, void (1 + 1)); // undefined undefined

// Ứng dụng: đảm bảo undefined tuyệt đối
let undefined = "not really undefined"; // override biến toàn cục (non-strict)
console.log(undefined); // "not really undefined"
console.log(void 0);    // undefined ← vẫn đúng!
