const raw = [1, 2, 2, 3, 3, 3, 4];
const unique = [...new Set(raw)]; // [1, 2, 3, 4]

const a = new Set([1, 2, 3, 4]);
const b = new Set([3, 4, 5, 6]);
const intersect = new Set([...a].filter(x => b.has(x))); // {3, 4}
