[1, 2, 3, 4].forEach(x => {
  if (x === 3) return; // continue, không break!
});
// Dùng for...of hoặc findIndex thay thế
for (const x of [1, 2, 3, 4]) {
  if (x === 3) break;
}
