console.log("1. sync start");

setTimeout(() => console.log("2. macrotask"), 0);

Promise.resolve().then(() => console.log("3. microtask 1"));
Promise.resolve().then(() => console.log("4. microtask 2"));

queueMicrotask(() => console.log("5. queueMicrotask"));

console.log("6. sync end");

// Kết quả: 1 → 6 → 3 → 4 → 5 → 2
// Microtasks (Promise, queueMicrotask) luôn chạy TRƯỚC macrotasks (setTimeout)
// Và microtasks chạy hết mới đến macrotasks
