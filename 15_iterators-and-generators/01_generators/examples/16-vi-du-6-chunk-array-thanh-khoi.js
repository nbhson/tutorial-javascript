function* chunk(arr, size) {
  for (let i = 0; i < arr.length; i += size) {
    yield arr.slice(i, i + size);  // mỗi khối là một mảng con
  }
}

const data = [1,2,3,4,5,6,7,8,9,10];
for (const c of chunk(data, 3)) {
  console.log(c); // [1,2,3] [4,5,6] [7,8,9] [10]
}
