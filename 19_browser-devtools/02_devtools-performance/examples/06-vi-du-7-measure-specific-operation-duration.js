performance.mark('start-operation');
// ... code to measure ...
performance.mark('end-operation');
performance.measure('operation-duration', 'start-operation', 'end-operation');

const measures = performance.getEntriesByName('operation-duration');
console.log(`Operation took: ${measures[0].duration.toFixed(2)}ms`);
