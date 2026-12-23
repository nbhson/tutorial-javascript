// Nội dung app.js trong thư mục
function a() { b(); }
function b() { c(); }
function c() {
  console.log("stack:");
  console.trace(); // in ra a → b → c
}
a();
// stack:
//     at c (<anonymous>:5:11)
//     at b (<anonymous>:2:17)
//     at a (<anonymous>:1:17)
//     at <anonymous>:6:1
