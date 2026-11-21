   // JavaScript single-threaded — không parallel CPU work
   // ✅ Dùng Web Worker cho CPU-heavy task
   const worker = new Worker("heavy-task.js");
   worker.postMessage(data);
   worker.onmessage = (e) => console.log(e.data);
