console.log("Before");
new Promise((resolve) => {
  console.log("Executor runs immediately");
  resolve("value");
});
console.log("After");
// Output: Before → Executor runs immediately → After → (microtask) value
