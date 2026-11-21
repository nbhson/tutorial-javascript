let result = (console.log("a"), console.log("b"), 42);
// In: "a", "b" rồi result = 42

// Ép nhiều thao tác vào một chỗ
let x = (a = 1, b = 2, a + b); // x = 3
