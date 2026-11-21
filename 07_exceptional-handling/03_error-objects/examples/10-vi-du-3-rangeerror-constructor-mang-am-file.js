console.log(new RangeError("range").name); // "RangeError"

// Thực tế: new Array(-1) throw RangeError
try {
  new Array(-1);
} catch (e) {
  console.log(e.name); // "RangeError"
  console.log(e.message); // "Invalid array length"
}
