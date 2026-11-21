// Bẫy 2: throw string mất stack trace
try {
  throw "something broke";
} catch (e) {
  console.log(e.message);  // undefined — string không có message!
  console.log(e.stack);    // undefined
}

// Fix: always throw Error instance
try {
  throw new Error("something broke");
} catch (e) {
  console.log(e.name);     // "Error"
  console.log(e.message);  // "something broke"
  console.log(typeof e.stack); // "string"
}
