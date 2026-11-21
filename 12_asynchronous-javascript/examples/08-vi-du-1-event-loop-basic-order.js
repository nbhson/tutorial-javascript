console.log("1. Start"); // sync

setTimeout(() => {
  console.log("2. Timeout");     // macrotask → chạy cuối
}, 0);

Promise.resolve()
  .then(() => console.log("3. Promise")); // microtask → chạy sau sync

console.log("4. End"); // sync

// Output: 1. Start → 4. End → 3. Promise → 2. Timeout
