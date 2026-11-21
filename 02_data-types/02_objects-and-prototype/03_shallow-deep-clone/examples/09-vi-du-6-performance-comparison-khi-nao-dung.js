const obj = { a: 1, b: { c: 2, d: { e: 3 } } };

// Test performance for 1M iterations
const iterations = 1000000;

// Shallow copy — fastest for flat objects
let start = performance.now();
for (let i = 0; i < iterations; i++) {
  const copy = { ...obj };
}
console.log(`Spread: ${(performance.now() - start).toFixed(1)}ms`);

// JSON deep copy — slower, data loss risk
start = performance.now();
for (let i = 0; i < iterations; i++) {
  const copy = JSON.parse(JSON.stringify(obj));
}
console.log(`JSON: ${(performance.now() - start).toFixed(1)}ms`);

// structuredClone — moderate, accurate
start = performance.now();
for (let i = 0; i < iterations; i++) {
  const copy = structuredClone(obj);
}
console.log(`structuredClone: ${(performance.now() - start).toFixed(1)}ms`);

// Conclusion:
// - Flat object → spread {...obj} (fastest)
// - Nested with Date/Map → structuredClone
// - Complex with functions → lodash cloneDeep
