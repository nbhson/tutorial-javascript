// Tự kiểm chứng
console.log(Boolean(""));       // false
console.log(Boolean("0"));      // true  ← string "0" KHÔNG rỗng!
console.log(Boolean([]));       // true  ← mảng rỗng vẫn truthy!
console.log(Boolean({}));       // true  ← object rỗng vẫn truthy!
console.log(Boolean("false"));  // true  ← string chứa ký tự là truthy
console.log(Boolean(0n));       // false
