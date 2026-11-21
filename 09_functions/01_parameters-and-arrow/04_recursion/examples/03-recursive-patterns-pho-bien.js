// 1. Counting down
function countDown(n) {
  if (n <= 0) return;
  console.log(n);
  countDown(n - 1);
}

// 2. Counting up (using call stack to reverse)
function countUp(n) {
  if (n <= 0) return;
  countUp(n - 1);
  console.log(n); // in sau khi recursive call return
}

// 3. Sum array
function sumArray(arr) {
  if (arr.length === 0) return 0;
  return arr[0] + sumArray(arr.slice(1));
}

// 4. Flatten nested array
function flatten(arr) {
  let out = [];
  for (const item of arr) {
    if (Array.isArray(item)) out = out.concat(flatten(item));
    else out.push(item);
  }
  return out;
}
