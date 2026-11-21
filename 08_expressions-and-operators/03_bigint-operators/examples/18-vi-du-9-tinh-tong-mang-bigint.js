function sumBigInts(arr) {
  return arr.reduce((acc, val) => acc + val, 0n);
}

const numbers = [10000000000000000n, 20000000000000000n, 30000000000000001n];
console.log(sumBigInts(numbers)); // 60000000000000001n
// ✅ Chính xác — Number sẽ mất precision
