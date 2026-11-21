const instance = new ClassName(arg1, arg2);
// 1. Tạo object rỗng {}
// 2. Set [[Prototype]] → ClassName.prototype
// 3. Gọi constructor với this = object mới
// 4. Return object mới (trừ khi constructor return object khác)
