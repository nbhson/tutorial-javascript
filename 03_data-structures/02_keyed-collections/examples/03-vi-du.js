// Map
const m = new Map([[1, 'one'], [2, 'two']]);
m.set({id: 1}, 'object-key'); // object key works!
m.get(1); // 'one'

// Set
const s = new Set([1, 2, 2, 3]); // Set {1, 2, 3}
s.has(2); // true
s.add(4); // returns Set, chainable

// WeakMap
const wm = new WeakMap();
const obj = {};
wm.set(obj, 'data');
// obj bị GC -> wm entry tự động remove

// Set operations
const a = new Set([1, 2, 3]);
const b = new Set([2, 3, 4]);
const union = new Set([...a, ...b]);           // {1,2,3,4}
const intersect = new Set([...a].filter(x => b.has(x))); // {2,3}
const diff = new Set([...a].filter(x => !b.has(x)));     // {1}
