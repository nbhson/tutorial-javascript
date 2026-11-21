try {
  null.f(); // đọc thuộc tính của null → TypeError
} catch (e) {
  console.log(e.name, e instanceof TypeError); // "TypeError" true
}

try {
  eval("a b"); // cú pháp sai → SyntaxError
} catch (e) {
  console.log(e.name); // "SyntaxError"
}

console.log(new RangeError("range").name); // "RangeError"
