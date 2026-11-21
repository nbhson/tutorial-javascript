const arrayLike = { 0: "a", 1: "b", 2: "c", length: 3 };

// Mượn Array.prototype methods
const slice = Array.prototype.slice.bind(arrayLike);
const arr = slice(); // ["a", "b", "c"]

const map = Array.prototype.map.bind(arrayLike);
const upper = map(item => item.toUpperCase()); // ["A", "B", "C"]
