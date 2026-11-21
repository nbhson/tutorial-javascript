console.log("A");
setTimeout(() => console.log("B"), 0);
console.log("C");
// Output: A → C → B (B chạy sau sync code, dù timeout = 0)
