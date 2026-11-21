async function fetchWithRetry(url, retries = 3, delay = 1000) {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url);
      if (response.ok) return await response.json();
      throw new Error(`HTTP ${response.status}`);
    } catch (error) {
      if (i === retries - 1) throw error; // last try — rethrow
      const waitTime = delay * Math.pow(2, i); // exponential: 1s, 2s, 4s
      console.log(`Retry ${i + 1}/${retries} in ${waitTime}ms...`);
      await new Promise(r => setTimeout(r, waitTime));
    }
  }
}
