function benchmarkAllocation() {
  const before = performance.memory?.usedJSHeapSize || 0;
  for (let i = 0; i < 100000; i++) {
    const obj = { id: i, data: new Array(100).fill(i) };
    // obj tự GC mỗi iteration (không lưu reference)
  }
  const after = performance.memory?.usedJSHeapSize || 0;
  console.log('Heap change:', (after - before) / 1024 / 1024, 'MB');
  // Nếu heap tăng đáng kể → có thể có leak hoặc GC chưa chạy
}
