function thrower() {
  throw new Error("Something went wrong");
}
function caller() {
  thrower();
}
caller();
// Error: Something went wrong
//     at thrower (<anonymous>:2:9)
//     at caller (<anonymous>:5:3)
//     at <anonymous>:7:1
// Stack trace giúp debug: biết lỗi từ đâu đến
