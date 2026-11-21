function* skipTake(iterable, skip, take) {
  let i = 0;
  for (const item of iterable) {
    if (i < skip) { i++; continue; }     // bỏ skip phần tử đầu
    if (take <= 0) break;                 // đủ take rồi thì dừng
    yield item;
    take--;
    i++;
  }
}

console.log([...skipTake([1,2,3,4,5,6,7,8], 2, 3)]); // [3, 4, 5]
