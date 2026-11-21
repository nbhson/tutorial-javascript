console.log(typeof 123, typeof null); // "number" "object"  ← typeof null là "object" (lỗi lịch sử của JS!)
console.log(void 0, void (1 + 1));    // undefined undefined
let o = { a: 1, b: 2 };
delete o.a;
console.log(o);                       // { b: 2 }
console.log(+"42", -"42", !0, !!1);   // 42 -42 true true
