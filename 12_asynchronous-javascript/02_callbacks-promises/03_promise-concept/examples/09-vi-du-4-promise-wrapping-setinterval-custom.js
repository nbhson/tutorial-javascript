function periodicTask(fn, intervalMs, maxCalls = Infinity) {
  return new Promise((resolve, reject) => {
    let calls = 0;
    const id = setInterval(() => {
      calls++;
      try {
        const result = fn(calls);
        if (calls >= maxCalls) {
          clearInterval(id);
          resolve(result);
        }
      } catch (err) {
        clearInterval(id);
        reject(err);
      }
    }, intervalMs);
  });
}
