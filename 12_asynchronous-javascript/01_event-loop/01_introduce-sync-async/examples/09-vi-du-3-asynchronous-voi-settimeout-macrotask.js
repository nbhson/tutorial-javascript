console.log("Start");
setTimeout(() => {
  console.log("Timer fired after 2 seconds");
}, 2000);
console.log("End");
// Start → End → (2 giây sau) Timer fired...
// setTimeout là macrotask → chạy sau mọi microtask
