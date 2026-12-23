// Nội dung app.js trong thư mục
function fib(n) {
  return n <= 1 ? n : fib(n - 1) + fib(n - 2);
}
console.log(fib(7)); // 13
// fib(7) = fib(6) + fib(5)
//        = (fib(5)+fib(4)) + (fib(4)+fib(3))
//        = ... = 13
