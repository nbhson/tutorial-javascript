let color = "red";               // global
function paint() {
  let color = "blue";            // shadow global color
  console.log(color);            // "blue" — dùng biến trong scope gần nhất
}
paint();
console.log(color);              // "red" — global không bị ảnh hưởng
