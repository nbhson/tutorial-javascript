console.log(1);
setTimeout(() => console.log("timeout 0"), 0); // macrotask → chạy sau
console.log(3);
// Output: 1 → 3 → timeout 0
