if (performance && performance.memory) {
  console.log("JS Heap Size:", performance.memory.usedJSHeapSize);
  console.log("JS Heap Limit:", performance.memory.jsHeapSizeLimit);
}
// Chỉ available trong Chrome DevTools / Node.js --expose-gc
