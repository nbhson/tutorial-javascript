console.log("1. Sync");

setTimeout(() => console.log("2. Macro"), 0);

Promise.resolve().then(() => console.log("3. Micro1"));
Promise.resolve().then(() => console.log("4. Micro2"));

console.log("5. Sync end");

// 1. Sync → 5. Sync end → 3. Micro1 → 4. Micro2 → 2. Macro
