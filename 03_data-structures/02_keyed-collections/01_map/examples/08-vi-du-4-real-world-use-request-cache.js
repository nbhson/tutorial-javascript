const apiCache = new Map();

async function fetchWithCache(url) {
  if (apiCache.has(url)) {
    console.log(`Cache hit: ${url}`);
    return apiCache.get(url);
  }
  const data = await fetch(url).then(r => r.json());
  apiCache.set(url, data);
  console.log(`Cache miss, stored: ${url}`);
  return data;
}

// Cache tự grow — trong production cần TTL/eviction policy
