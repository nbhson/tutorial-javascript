function customTrace(msg) {
  const err = new Error(msg);
  console.log(err.stack); // tương đương console.trace()
}

function level1() { level2(); }
function level2() { level3(); }
function level3() {
  customTrace("Current position in stack");
}
level1();
// Error: Current position in stack
//     at customTrace (<anonymous>:2:17)
//     at level3 (<anonymous>:9:3)
//     at level2 (<anonymous>:8:17)
//     at level1 (<anonymous>:7:17)
//     at <anonymous>:10:1
