console.log("A"); // 1. push console, run, pop

setTimeout(() => {
  console.log("B"); // 4. callback pushed to macrotask queue, runs when stack empty
}, 0);

console.log("C"); // 2. push console, run, pop

Promise.resolve().then(() => {
  console.log("D"); // 3. microtask — runs before macrotasks
});

console.log("E"); // 3. push console, run, pop

// Output: A → C → E → D → B
// Call stack: [console(A)] → [console(C)] → [console(E)] → empty
// Then microtask queue: [Promise.then(D)] → runs
// Then macrotask queue: [setTimeout(B)] → runs
