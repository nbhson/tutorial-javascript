// Kiểm chứng falsy
console.log(Boolean(false));       // false
console.log(Boolean(0));           // false
console.log(Boolean(-0));          // false
console.log(Boolean(0n));          // false
console.log(Boolean(""));          // false
console.log(Boolean(null));        // false
console.log(Boolean(undefined));   // false
console.log(Boolean(NaN));         // false

// Kiểm chứng truthy
console.log(Boolean(1));           // true
console.log(Boolean(-1));          // true
console.log(Boolean(Infinity));    // true
console.log(Boolean("0"));         // true — chuỗi "0" không rỗng!
console.log(Boolean("false"));     // true
console.log(Boolean([]));          // true — mảng rỗng vẫn truthy!
console.log(Boolean({}));          // true — object rỗng vẫn truthy!
console.log(Boolean(" "));         // true — chuỗi có khoảng trắng
