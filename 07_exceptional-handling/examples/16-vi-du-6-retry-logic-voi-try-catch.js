async function fetchWithRetry(url, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (e) {
      if (i === retries - 1) throw e; // lần cuối cùng — re-throw
      console.log(`Retry ${i + 1}/${retries}...`);
    }
  }
}
