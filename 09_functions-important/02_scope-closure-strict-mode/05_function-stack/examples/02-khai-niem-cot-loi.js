let g = 1;
function outer() {
  let o = 2;
  function inner() {
    console.log(g, o); // tìm g (global), rồi o (outer) — theo scope chain
  }
  inner();
}
outer(); // 1 2
