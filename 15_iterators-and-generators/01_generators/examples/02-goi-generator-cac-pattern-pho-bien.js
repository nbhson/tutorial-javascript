function* counter(start) {
  for (let i = start; ; i++) yield i;
}

// Pattern 1: for...of (phổ biến nhất)
for (const n of counter(10)) {
  if (n > 15) break;
  console.log(n); // 10, 11, 12, 13, 14, 15
}

// Pattern 2: gọi tay next()
const c = counter(10);
console.log(c.next()); // { value: 10, done: false }
console.log(c.next()); // { value: 11, done: false }

// Pattern 3: spread / Array.from
console.log([...counter(1), ...counter(1)]); // [1, 2, 3] — lấy 3 số đầu

// Pattern 4: destructuring
const [a, b, c] = counter(100);
console.log(a, b, c); // 100, 101, 102
