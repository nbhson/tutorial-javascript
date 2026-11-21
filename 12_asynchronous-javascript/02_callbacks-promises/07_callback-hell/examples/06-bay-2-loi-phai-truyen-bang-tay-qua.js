function async1(callback) {
  // forgot error handling
  callback(null, result);
}
function async2(a, callback) {
  if (!a) return callback(new Error("a is required")); // phải remember ở every step
  callback(null, result);
}
