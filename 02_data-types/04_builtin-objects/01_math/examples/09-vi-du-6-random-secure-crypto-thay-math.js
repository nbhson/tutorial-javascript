// ❌ Math.random() — predict được seed, KHÔNG dùng cho bảo mật
// ✅ crypto.getRandomValues() — CSPRNG

function secureRandomInt(min, max) {
  const range = max - min + 1;
  const limit = Math.floor(0xFFFFFFFF / range) * range;
  const arr = new Uint32Array(1);
  let value;
  do {
    crypto.getRandomValues(arr);
    value = arr[0];
  } while (value >= limit); // reject sampling — tránh modulo bias
  return (value % range) + min;
}

console.log(secureRandomInt(1, 100)); // random an toàn mật mã
