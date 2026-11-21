// 8 falsy values
console.log(!!false);              // false
console.log(!!0);                  // false
console.log(!!-0);                 // false
console.log(!!0n);                 // false
console.log(!!"");                 // false
console.log(!!null);               // false
console.log(!!undefined);          // false
console.log(!!NaN);                // false

// Các giá trị truthy phổ biến
console.log(!!1);                  // true
console.log(!!"hello");            // true
console.log(!![]);                 // true — mảng rỗng vẫn truthy!
console.log(!!{});                 // true — object rỗng vẫn truthy!
console.log(!!function(){});       // true
console.log(!!new Date());         // true
