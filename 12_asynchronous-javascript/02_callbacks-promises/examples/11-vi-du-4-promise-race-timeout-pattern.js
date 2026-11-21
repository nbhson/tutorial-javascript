async function fetchWithTimeout(url, timeoutMs = 5000) {
  const timeout = new Promise((_, reject) =>
    setTimeout(() => reject(new Error("Timeout")), timeoutMs)
  );
  const result = await Promise.race([fetch(url), timeout]);
  return result.json();
}
