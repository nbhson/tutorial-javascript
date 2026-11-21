// 8 falsy values (đúng 8, không phải 7!)
console.log(Boolean(false));       // false
console.log(Boolean(0));           // false
console.log(Boolean(-0));          // false
console.log(Boolean(0n));          // false
console.log(Boolean(""));          // false
console.log(Boolean(null));        // false
console.log(Boolean(undefined));   // false
console.log(Boolean(NaN));         // false

// Mọi thứ khác là truthy
console.log(Boolean(1));           // true
console.log(Boolean("0"));         // true — chuỗi "0" KHÔNG rỗng!
console.log(Boolean([]));          // true — mảng rỗng vẫn truthy!
console.log(Boolean({}));          // true — object rỗng vẫn truthy!
