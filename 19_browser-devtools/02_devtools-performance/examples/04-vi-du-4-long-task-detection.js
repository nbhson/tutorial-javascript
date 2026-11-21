// Performance API — detect long tasks automatically
if ('PerformanceObserver' in window) {
  const observer = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (entry.duration > 50) {
        console.warn(`Long task detected: ${entry.duration.toFixed(2)}ms`, entry.name);
      }
    }
  });
  observer.observe({ type: 'longtask', buffered: true });
}
