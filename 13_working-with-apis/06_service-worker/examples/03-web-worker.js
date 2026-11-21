// Main thread
const worker = new Worker("worker.js");
worker.postMessage({ task: "calculate", data: [1, 2, 3] });
worker.onmessage = (e) => console.log("Result:", e.data);
worker.onerror = (e) => console.error("Worker error:", e.message);

// worker.js
self.onmessage = (e) => {
  const { task, data } = e.data;
  if (task === "calculate") {
    const result = data.reduce((a, b) => a + b, 0);
    self.postMessage(result);
  }
};
