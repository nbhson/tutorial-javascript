  const obj = { a: 1, b: 2 };
  for (const v of obj) {} // TypeError: obj is not iterable
  // Phải dùng Object.values(obj) hoặc Object.entries(obj)
