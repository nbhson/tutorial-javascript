function f() {
  console.log(arguments);          // Arguments(3) [1, 2, 3]
  console.log(Array.from(arguments)); // [1, 2, 3] — thành mảng thật
  console.log(arguments.length);   // 3
}
f(1, 2, 3);

// Rest parameter — mảng thật, dùng được trong arrow
const arrow = (...args) => console.log(args);
arrow(1, 2); // [1, 2]
