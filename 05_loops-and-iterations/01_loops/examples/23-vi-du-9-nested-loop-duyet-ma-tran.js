const myArr = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];
for (let i = 0; i < myArr.length; i++) {
  for (let j = 0; j < myArr[i].length; j++) {
    // myArr[i][j] truy cập phần tử tại hàng i, cột j
    console.log(myArr[i][j]);
  }
}
// Kết quả: 1 2 3 4 5 6 7 8 9
