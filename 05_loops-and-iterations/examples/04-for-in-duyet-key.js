const obj = { a: 1, b: 2 };
for (const key in obj) {
  console.log(key);         // "a", "b"
  console.log(obj[key]);    // 1, 2
}
