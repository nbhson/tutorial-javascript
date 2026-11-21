console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");
// A → D → C → B
// Stack: A, D → Microtask: C → Macrotask: B
