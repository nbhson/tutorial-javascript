// Cách cũ — dùng arguments
function maxOld() {
  let max = -Infinity;
  for (let i = 0; i < arguments.length; i++) {
    if (arguments[i] > max) max = arguments[i];
  }
  return max;
}

// Cách mới — spread + Math.max
function maxNew(...nums) {
  return Math.max(...nums);
}

console.log(maxOld(1, 5, 3, 9, 2)); // 9
console.log(maxNew(1, 5, 3, 9, 2)); // 9

// Math.max native với spread
console.log(Math.max(...[1, 5, 3, 9, 2])); // 9
// ⚠️ Giới hạn: spread có thể overflow với mảng >100k elements
