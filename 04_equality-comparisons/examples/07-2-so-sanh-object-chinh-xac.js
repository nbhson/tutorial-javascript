const objA = { x: NaN };
const objB = { x: NaN };
console.log(Object.is(objA.x, objB.x)); // true — NaN === NaN đúng

// Dùng làm key trong Map
const map = new Map();
map.set(NaN, "found");
console.log(map.get(NaN)); // "found"
