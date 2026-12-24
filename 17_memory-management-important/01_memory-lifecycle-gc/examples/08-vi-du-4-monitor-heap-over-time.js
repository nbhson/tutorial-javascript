function profileMemory() {
  if (performance.memory) {
    const mb = (size) => (size / 1024 / 1024).toFixed(2);
    console.log({
      used: mb(performance.memory.usedJSHeapSize),
      total: mb(performance.memory.totalJSHeapSize),
      limit: mb(performance.memory.jsHeapSizeLimit)
    });
  }
}

profileMemory(); // before
// ... perform actions that allocate memory ...
profileMemory(); // after — so sánh để thấy allocation
