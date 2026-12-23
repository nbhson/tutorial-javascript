console.log("1. sync");

setTimeout(() => console.log("2. macrotask (setTimeout)"), 0);

Promise.resolve().then(() => console.log("3. microtask (promise)"));

queueMicrotask(() => console.log("4. microtask (queueMicrotask)"));

console.log("5. sync");

// Thứ tự: 1 → 5 → 3 → 4 → 2
// Microtasks (Promise) chạy TRƯỚC macrotasks (setTimeout)
