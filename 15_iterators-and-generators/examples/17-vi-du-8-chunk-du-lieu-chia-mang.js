function* chunk(arr, size) {
  for (let i = 0; i < arr.length; i += size) {
    yield arr.slice(i, i + size);
  }
}

const data = Array.from({ length: 10 }, (_, i) => i + 1);
for (const c of chunk(data, 3)) {
  console.log(c); // [1,2,3] [4,5,6] [7,8,9] [10]
}
