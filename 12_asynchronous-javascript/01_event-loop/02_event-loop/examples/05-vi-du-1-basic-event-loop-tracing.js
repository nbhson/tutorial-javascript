const foo = () => console.log("First");
const bar = () => setTimeout(() => console.log("Second"), 0);
const baz = () => console.log("Third");

bar(); // callback → Web API (timer 0ms) → queue
foo(); // First
baz(); // Third
// stack trống → Event Loop lấy callback từ queue
// Second   ← in cuối cùng
// Output: First → Third → Second
