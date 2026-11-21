console.log(age);      // undefined — khai báo `var age` đã được hoist lên trên
var age = 16;          // initialization (gán giá trị) xảy ra tại dòng này
// Quy trình thực tế:
// var age;             ← creation phase: age = undefined
// console.log(age);    ← execution phase: in undefined
// age = 16;            ← execution phase: gán 16
