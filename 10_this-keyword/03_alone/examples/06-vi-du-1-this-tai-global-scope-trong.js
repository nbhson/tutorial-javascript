// Chạy trong browser
console.log(this === globalThis);  // true
console.log(this === window);      // true
console.log(window === globalThis); // true

// Thêm property vào global (non-strict)
this.myGlobal = 42;
console.log(myGlobal);             // 42 (biến toàn cục)
console.log(globalThis.myGlobal);  // 42
