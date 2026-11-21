// main.js
const worker = new Worker("worker.js");

worker.postMessage({ operation: "sum", numbers: Array(1000000).fill(1) });
worker.onmessage = (e) => {
  console.log("Sum:", e.data);
  document.getElementById("result").textContent = e.data;
};

// worker.js
self.onmessage = (e) => {
  const { operation, numbers } = e.data;
  let result;
  
  if (operation === "sum") {
    result = numbers.reduce((a, b) => a + b, 0);
  } else if (operation === "fibonacci") {
    result = fibonacci(e.data.n);
  }
  
  self.postMessage(result);
};

function fibonacci(n) {
  if (n <= 1) return n;
  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) {
    [a, b] = [b, a + b];
  }
  return b;
}
