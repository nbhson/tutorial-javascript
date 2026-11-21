function example() {
  Math.max.apply(null, arguments); // ✅ arguments là array-like, apply chấp nhận
  Math.max.call(null, arguments);  // ❌ NaN — arguments là 1 đối số object
}
