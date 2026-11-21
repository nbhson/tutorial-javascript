// var: function-scoped, có thể khai báo lại, gán lại được
var x = 10;
var x = 20;         // ✅ không lỗi — khai báo lại
console.log(x);     // 20

// let: block-scoped, không khai báo lại được, gán lại được
let y = 10;
// let y = 20;      // ❌ SyntaxError: Identifier 'y' has already been declared
y = 20;             // ✅ gán lại được
console.log(y);     // 20

// const: block-scoped, không khai báo lại, không gán lại
const a = 11;
// a = 12;          // ❌ TypeError: Assignment to constant variable
// const a = 13;    // ❌ SyntaxError: Identifier 'a' has already been declared
console.log(a);     // 11
