// Primitive: truyền theo giá trị — hàm không thể sửa biến ngoài
function swapValue(a, b) {
  let temp = a;
  a = b;
  b = temp;
}
let x = 1, y = 2;
swapValue(x, y);
console.log(x, y); // 1 2 — không đổi!

// Object: truyền theo tham chiếu — hàm có thể sửa nội dung
function updateName(obj) {
  obj.name = 'Mercedes';
}
const f = { name: 'BMW' };
updateName(f);
console.log(f.name); // 'Mercedes' — đổi thật!
