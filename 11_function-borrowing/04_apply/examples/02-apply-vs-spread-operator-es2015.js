const nums = [1, 2, 3];

// ES5: apply
Math.max.apply(null, nums); // 3

// ES2015+: spread (ngắn gọn hơn)
Math.max(...nums); // 3

// Nhưng apply vẫn cần khi làm việc với arguments
function sum() {
  return Array.prototype.reduce.call(arguments, (a, b) => a + b, 0);
}
// apply version:
function sumApply() {
  return Array.prototype.reduce.apply(arguments, [(a, b) => a + b, 0]);
}
