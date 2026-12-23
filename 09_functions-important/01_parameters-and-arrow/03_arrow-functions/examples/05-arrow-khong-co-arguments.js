// Regular function — có arguments object
function regular() {
  console.log(arguments); // Arguments(2) [1, 2]
}
regular(1, 2);

// Arrow function — không có arguments riêng
const arrow = (...args) => console.log(args); // [1, 2]
arrow(1, 2);

// Arrow kế thừa arguments từ outer regular function
function outer() {
  const inner = () => console.log(arguments);
  inner();
}
outer(1, 2); // Arguments(2) [1, 2]
