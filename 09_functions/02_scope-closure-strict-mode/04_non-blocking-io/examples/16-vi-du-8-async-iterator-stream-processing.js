async function* generateNumbers(limit) {
  for (let i = 0; i < limit; i++) {
    await new Promise(r => setTimeout(r, 100)); // non-blocking delay
    yield i;
  }
}

// Consume async iterator
(async () => {
  for await (const num of generateNumbers(5)) {
    console.log(num); // 0, 1, 2, 3, 4 — mỗi số sau 100ms
  }
})();
// Non-blocking: event loop không bị chiếm bởi setTimeout
