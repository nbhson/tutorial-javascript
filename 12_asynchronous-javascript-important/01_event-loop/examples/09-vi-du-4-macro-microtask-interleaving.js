console.log("1");

setTimeout(() => {
  console.log("2");
  Promise.resolve().then(() => console.log("3"));
}, 0);

Promise.resolve().then(() => console.log("4"));

console.log("5");

// 1 → 5 → 4 → 2 → 3
// Giải thích: sync(1,5) → microtask(4) → macrotask(2) → microtask trong macrotask(3)
