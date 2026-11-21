const globalX = 100;

function demo() {
  const x = 10;              // function scope
  function inner() {
    const x = 1;             // inner function scope — shadow outer x
    console.log(x);          // 1 — dùng thằng gần nhất
  }
  inner();
  console.log(x);            // 10 — function scope của demo
}
demo();
console.log(globalX);         // 100 — global scope
