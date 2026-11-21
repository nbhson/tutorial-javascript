function a() { b(); }
function b() { c(); }
function c() {
  console.log("--- Stack trace ---");
  console.trace(); // in ra call stack tại thời điểm này
}
a();
// stack:
//     at c (<anonymous>:5:11)
//     at b (<anonymous>:2:17)
//     at a (<anonymous>:1:17)
//     at <anonymous>:7:1
