const obj = { a: 1, b: 2 };
delete obj.a;           // true — xóa thành công
console.log(obj);       // { b: 2 }

delete obj.b;           // true
delete obj.c;           // true — không lỗi dù key không tồn tại
console.log('c' in obj); // false

// ❌ Không xóa được biến khai báo bằng let/const/var
let x = 1;
delete x;               // false (non-strict) / TypeError (strict mode)
