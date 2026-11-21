// Performance API — measure task duration
performance.mark('start-render');

// ... DOM operations ...

performance.mark('end-render');
performance.measure('render-duration', 'start-render', 'end-render');

const measures = performance.getEntriesByName('render-duration');
console.log(`Render took: ${measures[0].duration.toFixed(2)}ms`);

// Long task detection (>50ms)
const entries = performance.getEntriesByType('longtask');
entries.forEach(entry => {
  console.log(`Long task: ${entry.duration.toFixed(2)}ms at ${entry.startTime}`);
});
