// Cách 1: Promise.race — timeout thắng thì fetch vẫn chạy ngầm, mất kết quả
async function fetchWithTimeout(url, timeoutMs = 5000) {
  const timeout = new Promise((_, reject) =>
    setTimeout(() => reject(new Error("Timeout")), timeoutMs)
  );
  const result = await Promise.race([fetch(url), timeout]);
  return result.json();
}

// Cách 2: AbortController — timeout thắng thì fetch bị hủy thật sự
async function fetchWithTimeoutAbort(url, timeoutMs = 5000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const result = await fetch(url, { signal: controller.signal });
    return await result.json();
  } catch (err) {
    if (err.name === "AbortError") {
      throw new Error(`Request quá hạn sau ${timeoutMs}ms`);
    }
    throw err;
  } finally {
    clearTimeout(timer); // dừng đồng hồ khi fetch xong (thắng hay thua)
  }
}

// Demo
(async () => {
  try {
    const data = await fetchWithTimeoutAbort(
      "https://jsonplaceholder.typicode.com/todos/1",
      5000
    );
    console.log("Dữ liệu:", data);
  } catch (err) {
    console.error("Lỗi:", err.message);
  }
})();
