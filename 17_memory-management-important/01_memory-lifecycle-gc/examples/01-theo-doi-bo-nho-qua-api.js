// Chrome-only API (không tiêu chuẩn)
if (performance.memory) {
  console.log('usedJSHeapSize:', (performance.memory.usedJSHeapSize / 1024 / 1024).toFixed(2), 'MB');
  console.log('totalJSHeapSize:', (performance.memory.totalJSHeapSize / 1024 / 1024).toFixed(2), 'MB');
  console.log('jsHeapSizeLimit:', (performance.memory.jsHeapSizeLimit / 1024 / 1024).toFixed(2), 'MB');
}
// used ≤ total ≤ limit
