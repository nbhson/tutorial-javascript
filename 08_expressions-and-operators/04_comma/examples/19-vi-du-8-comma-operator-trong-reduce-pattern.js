const numbers = [1, 2, 3, 4, 5];

// Dùng comma để vừa accumulate vừa log progress
const result = numbers.reduce((acc, val) => (
  console.log(`acc=${acc}, val=${val}`),
  acc + val
), 0);
console.log("total:", result); // 15
// acc=0, val=1
// acc=1, val=2
// acc=3, val=3
// acc=6, val=4
// acc=10, val=5
