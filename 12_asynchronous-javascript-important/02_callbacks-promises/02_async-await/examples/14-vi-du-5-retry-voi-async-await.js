async function fetchWithRetry(url, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const res = await fetch(url);
      if (res.ok) return res.json();
    } catch (err) {
      if (i === maxRetries - 1) throw err;
    }
    await new Promise(r => setTimeout(r, 1000 * Math.pow(2, i)));
  }
}
