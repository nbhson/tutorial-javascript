// Measure load time difference with/without cache
const measureLoad = async () => {
  const start = performance.now();

  // Hard reload to bypass cache
  await fetch('/app.js', { cache: 'no-store' });
  const noCacheTime = performance.now() - start;

  // Normal load (uses cache on 2nd visit)
  const start2 = performance.now();
  await fetch('/app.js', { cache: 'default' });
  const withCacheTime = performance.now() - start2;

  console.log(`Không cache: ${noCacheTime.toFixed(1)}ms`);
  console.log(`Có cache:    ${withCacheTime.toFixed(1)}ms`);
  console.log(`T tiết kiệm: ${(noCacheTime - withCacheTime).toFixed(1)}ms`);
};
