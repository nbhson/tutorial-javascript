// Nội dung app.js trong thư mục
let g = 1;
function outer() {
  let o = 2;
  function inner() {
    console.log(g, o); // 1 2 — scope chain: inner → outer → global
  }
  inner();
}
outer();
