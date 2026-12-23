function findFirst(arr, predicate) {
  for (let i = 0; i < arr.length; i++) {
    if (predicate(arr[i])) return arr[i]; // early exit — không duyệt hết
  }
  return undefined;
}
const scores = [55, 72, 91, 48, 85];
console.log(findFirst(scores, s => s >= 90)); // 91 — dừng ngay, không check 48, 85
