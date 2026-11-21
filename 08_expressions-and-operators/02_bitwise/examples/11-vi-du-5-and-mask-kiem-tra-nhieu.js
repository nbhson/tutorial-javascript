const READ   = 1;  // 0001
const WRITE  = 2;  // 0010
const EXEC   = 4;  // 0100
const DELETE = 8;  // 1000

let permissions = READ | WRITE | DELETE; // 0111 = 7

// Kiểm tra có READ không
console.log((permissions & READ) !== 0);   // true

// Kiểm tra có WRITE không
console.log((permissions & WRITE) !== 0);  // true

// Kiểm tra có EXEC không
console.log((permissions & EXEC) !== 0);   // false

// Mask multiple: có READ HOẶC WRITE
const hasReadWrite = (permissions & (READ | WRITE)) === (READ | WRITE);
console.log(hasReadWrite); // true

// Mask: có READ HOẶC WRITE (ít nhất một)
const hasAny = (permissions & (READ | WRITE)) !== 0;
console.log(hasAny); // true
