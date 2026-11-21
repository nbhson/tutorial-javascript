const scores = new Map([
  ["Alice", 85],
  ["Bob", 92],
  ["Carol", 78],
  ["Dave", 95],
]);

// forEach — không break được
scores.forEach((score, name) => {
  if (score < 80) console.log(`${name}: fail`);
  // không thể break!
});

// for...of — break được
for (const [name, score] of scores) {
  if (score >= 90) {
    console.log(`${name}: pass (first above 90)`);
    break;
  }
}
// Dave: pass (first above 90)
