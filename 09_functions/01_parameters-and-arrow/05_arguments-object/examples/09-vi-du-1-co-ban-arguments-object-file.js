// Nội dung app.js trong thư mục
function f() {
  console.log(arguments);            // Arguments(3) [1, 2, 3]
  console.log(Array.from(arguments)); // [1, 2, 3] — thành mảng thật
  console.log(arguments.length);     // 3
}
f(1, 2, 3); // Arguments(3) [1, 2, 3] / [1, 2, 3] / 3
