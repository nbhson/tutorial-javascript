console.log(Boolean(0));       // false
console.log(Boolean(""));      // false
console.log(Boolean(null));    // false
console.log(Boolean([]));      // true  — mảng rỗng vẫn "truthy"!
console.log(Boolean({}));      // true  — object rỗng cũng "truthy"!
console.log(Boolean("0"));     // true  — chuỗi "0" KHÔNG rỗng!
console.log(Boolean("false")); // true  — chuỗi chứa ký tự là truthy!
