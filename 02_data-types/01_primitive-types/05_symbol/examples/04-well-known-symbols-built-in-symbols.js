const arr = [1, 2];
console.log(arr[Symbol.iterator].toString());
// function values() { [native code] }

// Object tự thân đã có iterator — nên for...of làm việc được
for (const item of arr) {
  console.log(item); // 1, 2
}
