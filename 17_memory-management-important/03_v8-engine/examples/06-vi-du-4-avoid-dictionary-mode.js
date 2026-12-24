// ❌ Dictionary mode — property thêm sau khai báo → V8 không tạo hidden class
const obj = {};
obj.first = 1;
obj.second = 2;
obj.third = Math.random() > 0.5 ? 3 : 'three'; // conditional → dictionary

// ✅ Fixed offset mode — property cùng thứ tự, cùng kiểu
const obj2 = { first: 1, second: 2, third: 3 }; // hidden class optimization
