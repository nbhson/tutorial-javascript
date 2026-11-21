function counter() {
  counter.count++;
  return counter.count;
}
counter.count = 0; // Add property to function object

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
console.log(counter.count); // 3

// Common pattern: add utility methods to functions
function formatDate(date) {
  return date.toLocaleDateString("vi-VN");
}
formatDate.ISO = (date) => date.toISOString(); // static-like method

console.log(formatDate(new Date()));     // local format
console.log(formatDate.ISO(new Date())); // ISO format
