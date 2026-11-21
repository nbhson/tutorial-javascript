const arr = [1, 2, 3, 4, 5];

// Phương pháp 1: comma operator trong for
for (let i = 0, j = arr.length - 1; i < j; i++, j--) {
  console.log(`[${i}]=${arr[i]}, [${j}]=${arr[j]}`);
}
// [0]=1, [4]=5
// [1]=2, [3]=4
// [2]=3, [2]=3 (i === j, loop stops next iteration)

// Phương pháp 2: không dùng comma — rõ ràng hơn
let left = 0, right = arr.length - 1;
while (left < right) {
  console.log(`[${left}]=${arr[left]}, [${right}]=${arr[right]}`);
  left++;
  right--;
}
