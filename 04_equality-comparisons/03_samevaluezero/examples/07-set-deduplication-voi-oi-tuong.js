const seen = new Set();
const items = [{id: 1}, {id: 2}, {id: 1}, {id: 2}];

// Object reference-based dedup
items.forEach(item => seen.add(JSON.stringify(item)));
console.log(seen.size); // 2
