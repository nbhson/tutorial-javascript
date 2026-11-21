// Split work across 4 workers
const workers = Array.from({ length: 4 }, () => new Worker("worker.js"));
const chunks = splitArray(data, 4);

chunks.forEach((chunk, i) => {
  workers[i].postMessage({ operation: "process", data: chunk });
});

workers.forEach((w, i) => {
  w.onmessage = (e) => {
    results[i] = e.data;
    if (i === 3) mergeResults(results);
  };
});
