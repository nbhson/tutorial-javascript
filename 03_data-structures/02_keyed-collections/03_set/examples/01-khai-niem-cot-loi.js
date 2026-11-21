const set = new Set([1, 2, 2, 3]);
set.size; // 3
set.add(4);
set.has(2); // true
set.delete(2);
[...set]; // [1, 3, 4]
