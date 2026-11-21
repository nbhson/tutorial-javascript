try {
  throw new TypeError("bad type");
} catch (e) {
  console.log(e.name);      // "TypeError"
  console.log(e.message);   // "bad type"
  console.log(e.stack);     // "TypeError: bad type\n    at ..." — stack trace dài
}
