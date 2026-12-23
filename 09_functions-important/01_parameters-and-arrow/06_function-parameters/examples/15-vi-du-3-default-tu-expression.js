// Default từ hàm khác
function getTimestamp() { return Date.now(); }
function log(message, timestamp = getTimestamp()) {
  console.log(`[${timestamp}] ${message}`);
}
log("hello"); // "[1719... ] hello"

// Default từ Math
function randomBetween(min = 0, max = 100) {
  return Math.random() * (max - min) + min;
}
console.log(randomBetween());    // random giữa 0 và 100
console.log(randomBetween(10, 20)); // random giữa 10 và 20
