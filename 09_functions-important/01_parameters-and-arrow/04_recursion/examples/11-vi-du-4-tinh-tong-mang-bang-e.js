function sumArray(arr) {
  if (arr.length === 0) return 0;           // base case
  return arr[0] + sumArray(arr.slice(1));   // recursive case
}
console.log(sumArray([1, 2, 3, 4, 5])); // 15

// ✅ Tốt hơn: dùng reduce (iterative, không stack overflow)
console.log([1, 2, 3, 4, 5].reduce((a, b) => a + b, 0)); // 15
