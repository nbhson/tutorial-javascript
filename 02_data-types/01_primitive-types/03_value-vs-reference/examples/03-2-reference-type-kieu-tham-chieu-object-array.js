const arr = [1, 2, 3];
const arr2 = arr;      // arr2 trỏ cùng mảng
arr2.push(4);
console.log(arr);      // [1, 2, 3, 4] — arr cũng đổi!
// arr = [];           // ❌ TypeError — không gán lại được tham chiếu
