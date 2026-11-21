// app.js — main thread
const worker = new Worker('heavy-worker.js');
worker.postMessage({ n: 1e8 });
worker.onmessage = (e) => {
  console.log('Result:', e.data);
  // Main thread vẫn responsive trong khi worker tính toán
};

// heavy-worker.js
self.onmessage = (e) => {
  let s = 0;
  for (let i = 0; i < e.data.n; i++) s += i;
  self.postMessage(s);
};
