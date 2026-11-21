// Đếm số bit 1 trong số nguyên (Brian Kernighan's algorithm)
function countSetBits(n) {
  let count = 0;
  while (n > 0) {
    n &= n - 1; // xóa bit 1 thấp nhất
    count++;
  }
  return count;
}
console.log(countSetBits(7));   // 3  (7 = 111)
console.log(countSetBits(8));   // 1  (8 = 1000)
console.log(countSetBits(255)); // 8  (255 = 11111111)
