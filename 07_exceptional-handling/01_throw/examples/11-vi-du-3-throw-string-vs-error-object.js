// Throw string — mất thông tin
try {
  throw "string error";
} catch (e) {
  console.log(typeof e, e.message, e.stack);
  // "string" undefined undefined ← không có stack!
}

// Throw Error — đầy đủ thông tin
try {
  throw new Error("object error");
} catch (e) {
  console.log(typeof e, e.message, e.stack);
  // "object" object error [stack trace...] ← có stack!
}
