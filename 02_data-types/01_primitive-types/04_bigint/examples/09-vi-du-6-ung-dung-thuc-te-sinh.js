// Tạo random BigInt trong khoảng [0, max)
function randomBigInt(max) {
  const maxBytes = Math.ceil(max.toString(16).length / 2);
  const bytes = new Uint8Array(maxBytes);
  crypto.getRandomValues(bytes); // cryptographic secure random
  let result = 0n;
  for (const byte of bytes) {
    result = (result * 256n) + BigInt(byte);
  }
  return result % max;
}

const hugeRandom = randomBigInt(10n ** 50n); // random số đến 50 chữ số
console.log(hugeRandom);
console.log(typeof hugeRandom); // "bigint"
