const key1 = { id: 1 };
const key2 = { id: 1 }; // Same content, DIFFERENT object reference

m.set(key1, "value1");
console.log(m.get(key1));   // "value1" ✓
console.log(m.get(key2));   // undefined ✗ — khác object reference!
