async function fetchWithRetry(url, retries = 3, delay = 1000) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url);
      if (res.ok) return res.json();
    } catch (err) {
      if (i === retries - 1) throw err;
    }
    // exponential backoff
    await new Promise(resolve => setTimeout(resolve, delay * Math.pow(2, i)));
  }
}
