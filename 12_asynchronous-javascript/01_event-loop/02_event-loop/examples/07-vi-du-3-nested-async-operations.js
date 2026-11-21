console.log("A");

setTimeout(() => {
  console.log("B (setTimeout)");
  Promise.resolve().then(() => console.log("C (micro inside macro)"));
}, 0);

Promise.resolve().then(() => console.log("D (microtask)"));

console.log("E");

// A → E → D → B → C
