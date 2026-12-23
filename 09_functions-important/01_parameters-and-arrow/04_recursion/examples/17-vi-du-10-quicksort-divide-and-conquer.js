function quickSort(arr) {
  if (arr.length <= 1) return arr; // base case

  const pivot = arr[Math.floor(arr.length / 2)];
  const left = arr.filter(x => x < pivot);
  const middle = arr.filter(x => x === pivot);
  const right = arr.filter(x => x > pivot);

  return [...quickSort(left), ...middle, ...quickSort(right)];
  // recursive case: sort left and right, then combine
}
console.log(quickSort([3, 1, 4, 1, 5, 9, 2, 6])); // [1, 1, 2, 3, 4, 5, 6, 9]
// Time: O(n log n) average, Space: O(n) due to array creation
