console.log(3 == "3");   // true  — ép kiểu
console.log(3 === "3");  // false — nghiêm ngặt

console.log(true == "1");   // true  — ép kiểu: true→1, "1"→1
console.log(true === "1");  // false

console.log(undefined == null);   // true  — special case
console.log(undefined === null);  // false

console.log("This is a string." == new String("This is a string.")); // true
console.log("This is a string." === new String("This is a string.")); // false — object vs primitive
