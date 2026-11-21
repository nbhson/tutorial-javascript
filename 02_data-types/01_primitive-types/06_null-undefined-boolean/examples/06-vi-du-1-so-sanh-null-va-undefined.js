console.log(typeof null);          // "object" ← BUG LỊCH SỬ!
console.log(null == undefined);    // true  (loose equality)
console.log(null === undefined);   // false (strict: khác kiểu)

let x;
console.log(x, typeof x);          // undefined "undefined"

const y = null;
console.log(y, typeof y);          // null "object"

// Pattern thường gặp: kiểm tra "có giá trị"
function greet(name) {
  if (name != null) {              // bắt cả null VÀ undefined
    return `Xin chào, ${name}!`;
  }
  return "Xin chào, Khách!";
}
console.log(greet("Nam"));         // "Xin chào, Nam!"
console.log(greet(null));          // "Xin chào, Khách!"
console.log(greet(undefined));     // "Xin chào, Khách!"
