// Main thread
const ab = new ArrayBuffer(1);
worker.postMessage(ab); // copies data, không reference shared

// SharedArrayBuffer cần Atomics — requires cross-origin isolation headers
