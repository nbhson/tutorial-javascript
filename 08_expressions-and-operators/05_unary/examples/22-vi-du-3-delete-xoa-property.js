// Nội dung app.js trong thư mục
let o = { a: 1, b: 2 };
delete o.a;
console.log(o);                       // { b: 2 }
console.log("a" in o);               // false

// Xóa property không tồn tại — không lỗi
delete o.c;                          // true (không có lỗi)
console.log(o);                       // { b: 2 }

// ❌ Không xóa được biến
let x = 1;
delete x;                            // false (non-strict)
console.log(x);                      // 1 — vẫn tồn tại
