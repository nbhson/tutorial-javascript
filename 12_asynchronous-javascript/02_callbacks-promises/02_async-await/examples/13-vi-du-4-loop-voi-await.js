async function processAll(items) {
  const results = [];
  for (const item of items) {
    const res = await fetch(`/api/items/${item.id}`);
    const data = await res.json();
    results.push(data);
  }
  return results;
}

// Better: parallel trong loop
async function processAllParallel(items) {
  const promises = items.map(item => 
    fetch(`/api/items/${item.id}`).then(r => r.json())
  );
  return Promise.all(promises);
}
