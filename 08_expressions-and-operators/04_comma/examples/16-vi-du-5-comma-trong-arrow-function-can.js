// Arrow function với comma — implicit return là giá trị cuối
const fn = () => (console.log("a"), console.log("b"), "result");
console.log(fn());
// "a"
// "b"
// "result"

// ❌ Không có () — sẽ thành block statement, không phải expression
// const bad = () => console.log("a"), console.log("b"), "result";
// SyntaxError or returns "result" without side effects
