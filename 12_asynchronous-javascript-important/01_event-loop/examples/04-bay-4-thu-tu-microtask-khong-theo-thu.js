Promise.resolve().then(() => console.log("P1"));
Promise.resolve().then(() => console.log("P2"));
// P1 và P2 chạy ngay lập tức sau sync, nhưng thứ tự phụ thuộc enqueue order
