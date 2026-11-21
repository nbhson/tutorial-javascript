console.log("1. Start");

setTimeout(() => console.log("2. Timeout"), 0);      // macrotask
Promise.resolve().then(() => console.log("3. Promise")); // microtask
queueMicrotask(() => console.log("4. queueMicrotask"));  // microtask

console.log("5. End");

// 1. Start → 5. End → 3. Promise → 4. queueMicrotask → 2. Timeout
