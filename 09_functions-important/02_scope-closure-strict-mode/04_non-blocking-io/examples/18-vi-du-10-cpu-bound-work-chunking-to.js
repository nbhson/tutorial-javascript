// Problem: heavy computation blocks event loop
function heavyComputation() {
  let result = 0;
  for (let i = 0; i < 1e9; i++) {
    result += i;
  }
  return result;
}
// ⬇️ Chặn event loop ~100-500ms — UI đơ!

// Solution: chunk work với setTimeout
function chunkedComputation(total, chunkSize = 1000000, callback, index = 0) {
  const end = Math.min(index + chunkSize, total);
  let result = 0;
  for (let i = index; i < end; i++) {
    result += i;
  }
  if (end < total) {
    setTimeout(() => chunkedComputation(total, chunkSize, callback, end), 0);
  } else {
    callback(result);
  }
}
// ✅ UI vẫn responsive vì event loop không bị chiếm dài
chunkedComputation(1e9, 1e7, (result) => console.log("Done:", result));
