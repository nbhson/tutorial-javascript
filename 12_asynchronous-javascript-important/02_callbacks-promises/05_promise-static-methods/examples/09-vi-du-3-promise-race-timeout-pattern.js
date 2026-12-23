function fetchWithTimeout(url, timeoutMs = 3000) {
  const timeout = new Promise((_, reject) =>
    setTimeout(() => reject(new Error("Timeout")), timeoutMs)
  );
  return Promise.race([fetch(url), timeout]);
}

fetchWithTimeout("/api/slow-endpoint", 2000)
  .then(res => res.json())
  .catch(err => console.error(err.message));
