const m = new Map();
m.set("a", 1);
m.set("b", 2);

// 1. for...of trên entries
for (const [key, value] of m) {
  console.log(key, value); // "a" 1, "b" 2
}

// 2. forEach
m.forEach((value, key) => {
  console.log(key, value); // "a" 1, "b" 2
});

// 3. Explicit iterators
console.log([...m.keys()]);   // ["a", "b"]
console.log([...m.values()]); // [1, 2]
console.log([...m.entries()]); // [["a", 1], ["b", 2]]
