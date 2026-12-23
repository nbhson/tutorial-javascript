function example2() {
  try {
    return "from try";
  } finally {
    return "from finally"; // override tất cả return khác
  }
}
console.log(example2()); // "from finally"
